const crypto = require('crypto');
const blockchainService = require('../services/blockchainService');

function generateHash(data) {
  return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
}

function getInitialData() {
  const users = [
    {
      did: 'did:secureid:user:12345',
      name: 'Deenprasath',
      email: 'deenprasath@example.com',
      role: 'USER',
      status: 'VERIFIED',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      walletAddress: '0x71C...38A9',
      securityStatus: {
        identityVerified: true,
        walletProtected: true,
        privateKeyEnclave: 'Device TPM 2.0 / Enclave Protected',
        selectiveDisclosureActive: true,
        blockchainIntegrity: 'VERIFIED'
      }
    },
    {
      did: 'did:secureid:issuer:sathyabama',
      name: 'Sathyabama Institute of Science and Technology',
      email: 'registrar@sathyabama.ac.in',
      role: 'ISSUER',
      status: 'ACCREDITED',
      category: 'Higher Education Institution',
      accreditationId: 'NAAC-A++-2024-TN',
      publicKey: 'PUB_KEY_SATHYABAMA_ECDSA_SECP256K1'
    },
    {
      did: 'did:secureid:verifier:abc',
      name: 'ABC Technologies',
      email: 'hr-verify@abctech.com',
      role: 'VERIFIER',
      status: 'AUTHORIZED',
      category: 'Enterprise / Tech Recruiter',
      organizationCode: 'ORG-ABC-TECH-992'
    },
    {
      did: 'did:secureid:verifier:abcbank',
      name: 'ABC Bank (Mortgage & Finance)',
      email: 'risk-verify@abcbank.com',
      role: 'VERIFIER',
      status: 'AUTHORIZED',
      category: 'Financial Institution',
      organizationCode: 'FIN-BANK-551'
    }
  ];

  // Initialize DIDs in Blockchain Service
  users.forEach(u => {
    blockchainService.registerDID(u.did, u.role, u.name, u.publicKey);
  });

  const eduClaims = {
    name: 'Deenprasath',
    dob: '12 January 2005',
    address: 'Chennai, Tamil Nadu, India',
    degree: 'B.E Computer Science and Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    registrationNumber: 'SIT2026XXXX',
    grade: 'First Class with Distinction (CGPA 9.2/10.0)',
    graduationYear: '2026',
    specialization: 'Artificial Intelligence & Distributed Systems'
  };

  const eduHash = generateHash(eduClaims);
  const eduSig = blockchainService.constructor.signPayload(eduClaims);

  const certClaims = {
    name: 'Deenprasath',
    dob: '12 January 2005',
    certificationName: 'Certified Blockchain Solutions Architect (CBSA)',
    issuingBody: 'Global Blockchain Association',
    score: '94%',
    certificateNumber: 'CBSA-2026-8891'
  };
  const certHash = generateHash(certClaims);
  const certSig = blockchainService.constructor.signPayload(certClaims);

  const idClaims = {
    name: 'Deenprasath',
    dob: '12 January 2005',
    gender: 'Male',
    address: '42, Tech Corridor Avenue, OMR, Chennai - 600119',
    nationality: 'Indian',
    nationalIdentityNumber: 'SEC-IND-8829-1092'
  };
  const idHash = generateHash(idClaims);
  const idSig = blockchainService.constructor.signPayload(idClaims);

  // Register credential hashes on the blockchain
  const eduAnchored = blockchainService.registerCredentialHash(
    'VC-EDU-2026-001',
    eduHash,
    'did:secureid:issuer:sathyabama',
    'did:secureid:user:12345'
  );

  const certAnchored = blockchainService.registerCredentialHash(
    'VC-CERT-2026-042',
    certHash,
    'did:secureid:issuer:sathyabama',
    'did:secureid:user:12345'
  );

  const idAnchored = blockchainService.registerCredentialHash(
    'VC-ID-2026-789',
    idHash,
    'did:secureid:issuer:sathyabama',
    'did:secureid:user:12345'
  );

  const credentials = [
    {
      id: 'VC-EDU-2026-001',
      holderDid: 'did:secureid:user:12345',
      issuerDid: 'did:secureid:issuer:sathyabama',
      issuerName: 'Sathyabama Institute of Science and Technology',
      type: 'Degree Credential',
      title: 'Bachelor of Engineering',
      category: 'Education',
      claims: eduClaims,
      credentialHash: eduHash,
      signature: eduSig,
      status: 'VERIFIED',
      issuedAt: '2026-08-15T10:30:00Z',
      expiresAt: 'PERMANENT',
      txId: eduAnchored.transaction.txId,
      blockNumber: eduAnchored.block.index
    },
    {
      id: 'VC-CERT-2026-042',
      holderDid: 'did:secureid:user:12345',
      issuerDid: 'did:secureid:issuer:sathyabama',
      issuerName: 'Global Blockchain Association',
      type: 'Professional Certification',
      title: 'Certified Blockchain Architect',
      category: 'Certification',
      claims: certClaims,
      credentialHash: certHash,
      signature: certSig,
      status: 'VERIFIED',
      issuedAt: '2026-08-18T14:15:00Z',
      expiresAt: '2029-08-18T14:15:00Z',
      txId: certAnchored.transaction.txId,
      blockNumber: certAnchored.block.index
    },
    {
      id: 'VC-ID-2026-789',
      holderDid: 'did:secureid:user:12345',
      issuerDid: 'did:secureid:issuer:sathyabama',
      issuerName: 'Ministry of Digital Affairs & SSI Governance',
      type: 'National Identity',
      title: 'Digital Citizen Identity',
      category: 'Identity',
      claims: idClaims,
      credentialHash: idHash,
      signature: idSig,
      status: 'VERIFIED',
      issuedAt: '2026-08-05T09:00:00Z',
      expiresAt: '2036-08-05T09:00:00Z',
      txId: idAnchored.transaction.txId,
      blockNumber: idAnchored.block.index
    }
  ];

  // Preloaded Proof PRF-2026-0001
  const proofs = [
    {
      proofId: 'PRF-2026-0001',
      credentialId: 'VC-EDU-2026-001',
      holderDid: 'did:secureid:user:12345',
      holderName: 'Deenprasath',
      issuerDid: 'did:secureid:issuer:sathyabama',
      issuerName: 'Sathyabama Institute of Science and Technology',
      verifierDid: 'did:secureid:verifier:abc',
      verifierName: 'ABC Technologies',
      purpose: 'Verify whether the candidate holds a valid Bachelor\'s Degree.',
      requestedClaims: ['degree', 'institution'],
      disclosedClaims: {
        degree: 'B.E Computer Science and Engineering',
        institution: 'Sathyabama Institute of Science and Technology'
      },
      hiddenClaimsCount: 6,
      hiddenFieldsList: ['Date of Birth', 'Address', 'Registration Number', 'Grade', 'Graduation Year', 'Specialization'],
      status: 'VALID',
      proofSignature: 'PROOF_SIG_ZK_' + crypto.randomBytes(16).toString('hex'),
      anchoredHash: eduHash,
      createdAt: '2026-08-20T10:35:00Z',
      qrPayload: 'https://secureid.local/verify/PRF-2026-0001'
    }
  ];

  // Verification Requests
  const verificationRequests = [
    {
      requestId: 'REQ-2026-089',
      verifierDid: 'did:secureid:verifier:abc',
      verifierName: 'ABC Technologies',
      credentialType: 'Degree Credential',
      purpose: 'Verify whether the candidate holds a valid Bachelor\'s Degree.',
      requiredClaims: ['degree', 'institution'],
      optionalClaims: ['grade', 'graduationYear'],
      status: 'COMPLETED',
      proofId: 'PRF-2026-0001',
      createdAt: '2026-08-20T10:00:00Z'
    },
    {
      requestId: 'REQ-2026-092',
      verifierDid: 'did:secureid:verifier:abcbank',
      verifierName: 'ABC Bank (Mortgage & Finance)',
      credentialType: 'Property Title',
      purpose: 'Verify ownership title for collateral verification without revealing valuation or full address.',
      requiredClaims: ['propertyType', 'ownershipStatus', 'registrationAuthority'],
      optionalClaims: [],
      status: 'PENDING',
      createdAt: '2026-08-25T11:30:00Z'
    }
  ];

  // Digital Assets with granular RBAC/ABAC permissions
  const digitalAssets = [
    {
      assetId: 'AST-EDU-2026-001',
      title: 'Official Degree Certificate & Transcript',
      ownerDid: 'did:secureid:user:12345',
      ownerName: 'Deenprasath',
      issuer: 'Sathyabama Institute of Science and Technology',
      assetType: 'Academic Credential Asset',
      status: 'ACTIVE',
      createdDate: '15 August 2026',
      documentSize: '2.4 MB (Encrypted)',
      hash: '3a8829f0e1c2b9a78d65412093847291a823f9012a9c38192837461928374621',
      permissions: [
        { role: 'OWNER', entityName: 'Deenprasath', entityDid: 'did:secureid:user:12345', accessLevel: 'Full Access (Read/Share/Revoke)', canView: true, canShare: true, canTransfer: true, canVerify: true, canRevoke: true },
        { role: 'VERIFIER', entityName: 'ABC Technologies', entityDid: 'did:secureid:verifier:abc', accessLevel: 'Selective Disclosure (View Only)', canView: true, canShare: false, canTransfer: false, canVerify: true, canRevoke: false },
        { role: 'ISSUER', entityName: 'Sathyabama Institute', entityDid: 'did:secureid:issuer:sathyabama', accessLevel: 'Audit & Status Only', canView: false, canShare: false, canTransfer: false, canVerify: true, canRevoke: true }
      ]
    },
    {
      assetId: 'AST-PROP-2026-001',
      title: 'Residential Property Title Deed (OMR Chennai)',
      ownerDid: 'did:secureid:user:12345',
      ownerName: 'Deenprasath',
      issuer: 'Government Land Registry Authority',
      assetType: 'Real Estate Asset',
      status: 'ACTIVE',
      createdDate: '10 July 2026',
      documentSize: '4.8 MB (Encrypted)',
      hash: '9f81a74e0d9b1c2a3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
      permissions: [
        { role: 'OWNER', entityName: 'Deenprasath', entityDid: 'did:secureid:user:12345', accessLevel: 'Full Access', canView: true, canShare: true, canTransfer: true, canVerify: true, canRevoke: true },
        { role: 'VERIFIER', entityName: 'ABC Bank', entityDid: 'did:secureid:verifier:abcbank', accessLevel: 'View & Verify Only', canView: true, canShare: false, canTransfer: false, canVerify: true, canRevoke: false },
        { role: 'AUTHORIZED_ORG', entityName: 'Government Land Registry Authority', entityDid: 'did:secureid:issuer:landregistry', accessLevel: 'Verify Only', canView: false, canShare: false, canTransfer: false, canVerify: true, canRevoke: true }
      ]
    },
    {
      assetId: 'AST-LIC-2026-003',
      title: 'Cybersecurity & Drone Pilot License',
      ownerDid: 'did:secureid:user:12345',
      ownerName: 'Deenprasath',
      issuer: 'Directorate General of Civil Aviation',
      assetType: 'Professional License',
      status: 'ACTIVE',
      createdDate: '01 June 2026',
      documentSize: '1.1 MB (Encrypted)',
      hash: 'a1b2c3d4e5f60718293a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
      permissions: [
        { role: 'OWNER', entityName: 'Deenprasath', entityDid: 'did:secureid:user:12345', accessLevel: 'Full Access', canView: true, canShare: true, canTransfer: true, canVerify: true, canRevoke: true },
        { role: 'VERIFIER', entityName: 'Security Checkpoint Authority', entityDid: 'did:secureid:verifier:security', accessLevel: 'Verify Only', canView: false, canShare: false, canTransfer: false, canVerify: true, canRevoke: false }
      ]
    },
    {
      assetId: 'AST-EMP-2026-004',
      title: 'Prior Experience & Research Fellowship Credential',
      ownerDid: 'did:secureid:user:12345',
      ownerName: 'Deenprasath',
      issuer: 'Defense Research & Development Organization (DRDO)',
      assetType: 'Employment & Security Record',
      status: 'ACTIVE',
      createdDate: '12 May 2026',
      documentSize: '3.0 MB (Encrypted)',
      hash: '77a88b99c00d11e22f33a44b55c66d77e88f99a00b11c22d33e44f55a66b77c8',
      permissions: [
        { role: 'OWNER', entityName: 'Deenprasath', entityDid: 'did:secureid:user:12345', accessLevel: 'Full Access', canView: true, canShare: true, canTransfer: true, canVerify: true, canRevoke: true }
      ]
    }
  ];

  const auditLogs = [
    {
      id: 'LOG-1001',
      action: 'Credential verified by ABC Technologies',
      user: 'Deenprasath',
      organization: 'ABC Technologies',
      timestamp: '2026-08-20T10:42:00Z',
      status: 'SUCCESS',
      txId: 'TX-VERIFY-9A83F1',
      details: 'Selective disclosure proof PRF-2026-0001 verified. Disclosed claims: degree, institution. Zero PII exposed.'
    },
    {
      id: 'LOG-1002',
      action: 'Selective disclosure proof generated',
      user: 'Deenprasath',
      organization: 'Self (User Wallet)',
      timestamp: '2026-08-20T10:35:00Z',
      status: 'SUCCESS',
      txId: 'TX-PROOF-7B12C4',
      details: 'Proof PRF-2026-0001 created for ABC Technologies. 2 claims disclosed, 6 claims kept confidential.'
    },
    {
      id: 'LOG-1003',
      action: 'Degree credential issued & anchored on blockchain',
      user: 'Deenprasath',
      organization: 'Sathyabama Institute of Science and Technology',
      timestamp: '2026-08-15T10:32:00Z',
      status: 'SUCCESS',
      txId: eduAnchored.transaction.txId,
      details: 'Credential VC-EDU-2026-001 issued. Hash anchored to block #' + eduAnchored.block.index + '.'
    },
    {
      id: 'LOG-1004',
      action: 'Property title accessed by authorized verifier',
      user: 'Deenprasath',
      organization: 'ABC Bank (Mortgage & Finance)',
      timestamp: '2026-08-16T09:20:00Z',
      status: 'SUCCESS',
      txId: 'TX-ACCESS-5E29D3',
      details: 'Read access verified under RBAC policy for AST-PROP-2026-001.'
    },
    {
      id: 'LOG-1005',
      action: 'Age & Identity proof verification completed',
      user: 'Deenprasath',
      organization: 'National Travel Security Portal',
      timestamp: '2026-08-12T14:10:00Z',
      status: 'SUCCESS',
      txId: 'TX-ID-3C98B2',
      details: 'Zero-knowledge age requirement (>18) proven without revealing date of birth.'
    }
  ];

  return {
    users,
    credentials,
    proofs,
    verificationRequests,
    digitalAssets,
    auditLogs
  };
}

module.exports = { getInitialData, generateHash };
