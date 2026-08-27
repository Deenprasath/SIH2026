const { getInitialData, generateHash } = require('./initialData');
const blockchainService = require('../services/blockchainService');

class DataStore {
  constructor() {
    this.init();
  }

  init() {
    const data = getInitialData();
    this.users = data.users;
    this.credentials = data.credentials;
    this.proofs = data.proofs;
    this.verificationRequests = data.verificationRequests;
    this.digitalAssets = data.digitalAssets;
    this.auditLogs = data.auditLogs;
  }

  // Users
  getUserByRole(role) {
    return this.users.find(u => u.role === role.toUpperCase()) || this.users[0];
  }

  getUserByDid(did) {
    return this.users.find(u => u.did === did) || null;
  }

  getAllUsers() {
    return this.users;
  }

  // Credentials
  getCredentialsByHolder(holderDid) {
    return this.credentials.filter(c => c.holderDid === holderDid);
  }

  getCredentialsByIssuer(issuerDid) {
    return this.credentials.filter(c => c.issuerDid === issuerDid);
  }

  getAllCredentials() {
    return this.credentials;
  }

  getCredentialById(id) {
    return this.credentials.find(c => c.id === id) || null;
  }

  issueCredential({
    holderName,
    holderDid,
    issuerDid,
    issuerName,
    type,
    title,
    category,
    claims,
    expiresAt
  }) {
    const count = this.credentials.length + 1;
    const credentialId = `VC-${(type || 'EDU').substring(0, 3).toUpperCase()}-2026-00${count}`;
    const credentialHash = generateHash(claims);
    const signature = blockchainService.constructor.signPayload(claims);

    // Anchor hash on blockchain
    const { transaction, block } = blockchainService.registerCredentialHash(
      credentialId,
      credentialHash,
      issuerDid,
      holderDid
    );

    const newCredential = {
      id: credentialId,
      holderDid,
      holderName,
      issuerDid,
      issuerName: issuerName || 'Authorized Issuer',
      type: type || 'Degree Credential',
      title: title || `${type} for ${holderName}`,
      category: category || 'General',
      claims,
      credentialHash,
      signature,
      status: 'VERIFIED',
      issuedAt: new Date().toISOString(),
      expiresAt: expiresAt || 'PERMANENT',
      txId: transaction.txId,
      blockNumber: block.index
    };

    this.credentials.unshift(newCredential);

    // Create Audit Log
    this.addAuditLog({
      action: `${type || 'Credential'} issued & anchored on blockchain`,
      user: holderName || holderDid,
      organization: issuerName || issuerDid,
      status: 'SUCCESS',
      txId: transaction.txId,
      details: `Credential ${credentialId} issued. Anchored on Block #${block.index} with SHA-256 Hash: ${credentialHash.substring(0, 16)}...`
    });

    return { credential: newCredential, transaction, block };
  }

  revokeCredential(credentialId, reason, issuerDid) {
    const cred = this.getCredentialById(credentialId);
    if (!cred) throw new Error('Credential not found');

    const { transaction, block } = blockchainService.revokeCredential(credentialId, reason, issuerDid);
    cred.status = 'REVOKED';
    cred.revocationReason = reason;
    cred.revokedAt = transaction.timestamp;

    this.addAuditLog({
      action: `Credential ${credentialId} revoked`,
      user: cred.claims?.name || cred.holderDid,
      organization: cred.issuerName || issuerDid,
      status: 'REVOKED',
      txId: transaction.txId,
      details: `Revocation anchored on Block #${block.index}. Reason: ${reason}`
    });

    return { credential: cred, transaction, block };
  }

  // Proofs & Selective Disclosure
  createProof({
    credentialId,
    holderDid,
    verifierDid,
    verifierName,
    purpose,
    selectedClaimsKeys
  }) {
    const cred = this.getCredentialById(credentialId);
    if (!cred) throw new Error('Referenced credential not found in wallet');

    // Check blockchain status
    const statusCheck = blockchainService.checkCredentialStatus(credentialId);
    if (!statusCheck.isValid) {
      throw new Error(`Cannot generate proof: Credential is ${statusCheck.status}`);
    }

    const disclosedClaims = {};
    const hiddenFieldsList = [];

    Object.keys(cred.claims).forEach(key => {
      if (selectedClaimsKeys.includes(key)) {
        disclosedClaims[key] = cred.claims[key];
      } else {
        hiddenFieldsList.push(key);
      }
    });

    const proofCount = this.proofs.length + 1;
    const proofId = `PRF-2026-000${proofCount}`;
    const proofSignature = 'PROOF_SIG_ZK_' + generateHash({ credentialId, disclosedClaims, holderDid }).substring(0, 24);

    const newProof = {
      proofId,
      credentialId,
      holderDid,
      holderName: cred.claims?.name || 'Deenprasath',
      issuerDid: cred.issuerDid,
      issuerName: cred.issuerName,
      verifierDid: verifierDid || 'did:secureid:verifier:abc',
      verifierName: verifierName || 'ABC Technologies',
      purpose: purpose || 'Selective verification of required credentials',
      requestedClaims: selectedClaimsKeys,
      disclosedClaims,
      hiddenClaimsCount: hiddenFieldsList.length,
      hiddenFieldsList,
      status: 'VALID',
      proofSignature,
      anchoredHash: cred.credentialHash,
      createdAt: new Date().toISOString(),
      qrPayload: `https://secureid.local/verify/${proofId}`
    };

    this.proofs.unshift(newProof);

    // Record on blockchain transaction log
    const { transaction } = blockchainService.recordTransaction('PROOF_GENERATION', {
      proofId,
      credentialId,
      holderDid,
      verifierDid: newProof.verifierDid,
      disclosedClaimsCount: selectedClaimsKeys.length
    }, holderDid);

    this.addAuditLog({
      action: 'Selective disclosure proof generated',
      user: cred.claims?.name || holderDid,
      organization: 'Self (User Wallet)',
      status: 'SUCCESS',
      txId: transaction.txId,
      details: `Proof ${proofId} created for ${newProof.verifierName}. ${selectedClaimsKeys.length} claims revealed, ${hiddenFieldsList.length} claims kept private.`
    });

    return newProof;
  }

  getProofById(proofId) {
    return this.proofs.find(p => p.proofId === proofId) || null;
  }

  verifyProof(proofId) {
    const proof = this.getProofById(proofId);
    if (!proof) {
      return {
        isValid: false,
        status: 'NOT_FOUND',
        message: `Proof ID ${proofId} not found on the network.`
      };
    }

    // 1. Verify Issuer Signature & Hash on Blockchain
    const blockchainCheck = blockchainService.checkCredentialStatus(proof.credentialId);
    if (!blockchainCheck.isValid) {
      return {
        isValid: false,
        status: blockchainCheck.status,
        message: `Underlying credential is ${blockchainCheck.status}`,
        proof
      };
    }

    // 2. Record verification transaction
    const { transaction, block } = blockchainService.recordTransaction('PROOF_VERIFICATION', {
      proofId,
      credentialId: proof.credentialId,
      verifierDid: proof.verifierDid,
      status: 'VERIFIED'
    }, proof.verifierDid);

    // 3. Add to audit log
    this.addAuditLog({
      action: `Credential verified by ${proof.verifierName}`,
      user: proof.holderName,
      organization: proof.verifierName,
      status: 'SUCCESS',
      txId: transaction.txId,
      details: `Selective disclosure proof ${proofId} verified. Disclosed claims: ${Object.keys(proof.disclosedClaims).join(', ')}. Zero undisclosed PII exposed.`
    });

    return {
      isValid: true,
      status: 'VALID',
      message: 'Proof verified successfully against blockchain ledger.',
      proof: {
        proofId: proof.proofId,
        holderName: proof.holderName,
        issuerName: proof.issuerName,
        credentialType: 'Degree Credential',
        disclosedClaims: proof.disclosedClaims,
        hiddenClaimsCount: proof.hiddenClaimsCount,
        credentialStatus: 'VALID',
        issuerSignatureStatus: 'VALID',
        blockchainRecordStatus: 'VERIFIED',
        anchoredHash: proof.anchoredHash,
        verifiedAt: new Date().toISOString(),
        txId: transaction.txId,
        blockNumber: block.index,
        privacyNote: 'Selective disclosure protected the user\'s private information (DOB, Address, Registration No etc. were kept in private wallet).'
      }
    };
  }

  // Verification Requests
  getVerificationRequests() {
    return this.verificationRequests;
  }

  createVerificationRequest(req) {
    const id = `REQ-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newReq = {
      requestId: id,
      ...req,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };
    this.verificationRequests.unshift(newReq);
    return newReq;
  }

  // Digital Assets & Permissions
  getDigitalAssets() {
    return this.digitalAssets;
  }

  getDigitalAssetById(assetId) {
    return this.digitalAssets.find(a => a.assetId === assetId) || null;
  }

  updateAssetPermissions(assetId, permissions, updatedBy) {
    const asset = this.getDigitalAssetById(assetId);
    if (!asset) throw new Error('Asset not found');

    asset.permissions = permissions;

    const { transaction } = blockchainService.recordTransaction('ACCESS_PERMISSION_UPDATE', {
      assetId,
      updatedBy: updatedBy || 'did:secureid:user:12345',
      timestamp: new Date().toISOString()
    }, updatedBy);

    this.addAuditLog({
      action: `Access permissions updated for ${asset.title}`,
      user: asset.ownerName,
      organization: 'Security & Access Control Layer',
      status: 'SUCCESS',
      txId: transaction.txId,
      details: `Permissions policy modified for asset ${assetId}. RBAC/ABAC rules synchronized.`
    });

    return asset;
  }

  // Audit Logs
  getAuditLogs() {
    return this.auditLogs;
  }

  addAuditLog(log) {
    const id = `LOG-${1000 + this.auditLogs.length + 1}`;
    const newLog = {
      id,
      timestamp: new Date().toISOString(),
      ...log
    };
    this.auditLogs.unshift(newLog);
    return newLog;
  }
}

module.exports = new DataStore();
