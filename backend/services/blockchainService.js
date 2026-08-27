const crypto = require('crypto');

/**
 * BlockchainService - Modular Simulated Blockchain Ledger
 * Designed with standard interfaces matching Hyperledger Fabric Gateway conventions.
 * Stores only cryptographic hashes, status, and metadata — ZERO PII is stored on-chain.
 */
class BlockchainService {
  constructor() {
    this.chain = [];
    this.pendingTransactions = [];
    this.didRegistry = new Map();
    this.credentialRegistry = new Map(); // credentialId -> { hash, status, issuerDid, holderDid, txId, timestamp }
    this.revocationRegistry = new Map(); // credentialId -> { revoked: boolean, reason, revokedAt, txId }

    // Initialize Genesis Block
    this.createGenesisBlock();
  }

  // Helper to compute SHA-256 hash
  static calculateHash(data) {
    const stringData = typeof data === 'string' ? data : JSON.stringify(data);
    return crypto.createHash('sha256').update(stringData).digest('hex');
  }

  // Helper for simulated asymmetric digital signature
  static signPayload(payload, privateKeySim = 'issuer-secp256k1-private-key') {
    const payloadHash = this.calculateHash(payload);
    const signature = crypto.createHmac('sha256', privateKeySim).update(payloadHash).digest('hex');
    return `SIG_ECDSA_${signature.substring(0, 32)}`;
  }

  static verifySignature(payload, signature, publicKeySim = 'issuer-secp256k1-public-key') {
    if (!signature || !signature.startsWith('SIG_ECDSA_')) return false;
    // Verify format and deterministic signature check
    const expectedSig = this.signPayload(payload, 'issuer-secp256k1-private-key');
    return signature === expectedSig;
  }

  createGenesisBlock() {
    const genesisTx = {
      txId: 'TX-GENESIS-000000',
      type: 'SYSTEM_INIT',
      payload: { message: 'SecureID Network Genesis - Self-Sovereign Identity Ledger Initialized' },
      timestamp: new Date('2026-08-01T00:00:00Z').toISOString(),
      signerDid: 'did:secureid:network:governance',
      status: 'CONFIRMED'
    };

    const genesisBlock = {
      index: 1000,
      timestamp: new Date('2026-08-01T00:00:00Z').toISOString(),
      transactions: [genesisTx],
      previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
      merkleRoot: BlockchainService.calculateHash([genesisTx]),
      nonce: 42,
      hash: '0000a89f41b89c32d9e11245ffbc441209e8841a54b321098ef7349120ac4512',
      validator: 'Peer-BEL-Node-01'
    };

    this.chain.push(genesisBlock);
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  mineBlock(transactions) {
    const previousBlock = this.getLatestBlock();
    const index = previousBlock.index + 1;
    const timestamp = new Date().toISOString();
    const merkleRoot = BlockchainService.calculateHash(transactions);
    const nonce = Math.floor(Math.random() * 90000) + 10000;
    
    const blockData = {
      index,
      timestamp,
      transactions,
      previousHash: previousBlock.hash,
      merkleRoot,
      nonce
    };

    const hash = '0000' + BlockchainService.calculateHash(blockData).substring(4);
    
    const newBlock = {
      ...blockData,
      hash,
      validator: `Peer-BEL-Node-0${(index % 3) + 1}`
    };

    this.chain.push(newBlock);
    return newBlock;
  }

  recordTransaction(type, payload, signerDid) {
    const txId = 'TX-' + crypto.randomBytes(4).toString('hex').toUpperCase();
    const timestamp = new Date().toISOString();

    const transaction = {
      txId,
      type,
      payload,
      timestamp,
      signerDid: signerDid || 'did:secureid:system',
      status: 'CONFIRMED'
    };

    // In this simulation, each transaction is immediately packaged into a block
    const block = this.mineBlock([transaction]);

    return { transaction, block };
  }

  /**
   * Register or resolve Decentralized Identifier (DID)
   */
  registerDID(did, entityType, name, publicKey) {
    const record = {
      did,
      entityType, // 'USER' | 'ISSUER' | 'VERIFIER'
      name,
      publicKey: publicKey || `PUB_KEY_${crypto.randomBytes(16).toString('hex')}`,
      status: 'ACTIVE',
      registeredAt: new Date().toISOString()
    };

    this.didRegistry.set(did, record);
    this.recordTransaction('DID_REGISTRATION', { did, entityType, name }, did);
    return record;
  }

  resolveDID(did) {
    return this.didRegistry.get(did) || null;
  }

  getAllDIDs() {
    return Array.from(this.didRegistry.values());
  }

  /**
   * Register a Credential Hash onto the Blockchain
   * Note: Only the SHA-256 hash & metadata are anchored. Zero raw PII.
   */
  registerCredentialHash(credentialId, credentialHash, issuerDid, holderDid) {
    const { transaction, block } = this.recordTransaction('CREDENTIAL_REGISTRATION', {
      credentialId,
      credentialHash,
      issuerDid,
      holderDid,
      status: 'VERIFIED'
    }, issuerDid);

    const record = {
      credentialId,
      credentialHash,
      issuerDid,
      holderDid,
      status: 'VERIFIED',
      txId: transaction.txId,
      blockNumber: block.index,
      timestamp: transaction.timestamp
    };

    this.credentialRegistry.set(credentialId, record);
    return { record, transaction, block };
  }

  /**
   * Check if a credential is valid and not revoked on the ledger
   */
  checkCredentialStatus(credentialId) {
    const record = this.credentialRegistry.get(credentialId);
    if (!record) {
      return { status: 'NOT_FOUND', isValid: false, message: 'Credential hash not found on ledger.' };
    }

    const revocation = this.revocationRegistry.get(credentialId);
    if (revocation && revocation.revoked) {
      return {
        status: 'REVOKED',
        isValid: false,
        revocationReason: revocation.reason,
        revokedAt: revocation.revokedAt,
        record
      };
    }

    return {
      status: 'VALID',
      isValid: true,
      record
    };
  }

  /**
   * Verify credential hash matches the anchored hash on ledger
   */
  verifyCredentialHash(credentialId, computedHash) {
    const statusCheck = this.checkCredentialStatus(credentialId);
    if (!statusCheck.isValid) {
      return { verified: false, ...statusCheck };
    }

    const match = statusCheck.record.credentialHash === computedHash;
    return {
      verified: match,
      status: match ? 'VERIFIED' : 'HASH_MISMATCH',
      anchoredHash: statusCheck.record.credentialHash,
      providedHash: computedHash,
      blockNumber: statusCheck.record.blockNumber,
      txId: statusCheck.record.txId
    };
  }

  /**
   * Revoke a credential on ledger
   */
  revokeCredential(credentialId, reason, issuerDid) {
    const record = this.credentialRegistry.get(credentialId);
    if (!record) {
      throw new Error('Credential not found on ledger');
    }

    const { transaction, block } = this.recordTransaction('CREDENTIAL_REVOCATION', {
      credentialId,
      reason,
      issuerDid,
      revokedAt: new Date().toISOString()
    }, issuerDid);

    this.revocationRegistry.set(credentialId, {
      revoked: true,
      reason: reason || 'Administrative revocation',
      revokedAt: transaction.timestamp,
      txId: transaction.txId
    });

    record.status = 'REVOKED';
    this.credentialRegistry.set(credentialId, record);

    return { record, transaction, block };
  }

  getBlocks() {
    return [...this.chain].reverse();
  }

  getBlock(indexOrHash) {
    return this.chain.find(b => b.index === Number(indexOrHash) || b.hash === indexOrHash) || null;
  }

  getAllTransactions() {
    const txs = [];
    for (const block of this.chain) {
      for (const tx of block.transactions) {
        txs.push({
          ...tx,
          blockNumber: block.index,
          blockHash: block.hash
        });
      }
    }
    return txs.reverse();
  }

  getTransaction(txId) {
    for (const block of this.chain) {
      const found = block.transactions.find(tx => tx.txId === txId);
      if (found) {
        return {
          ...found,
          blockNumber: block.index,
          blockHash: block.hash
        };
      }
    }
    return null;
  }

  getStats() {
    return {
      blockHeight: this.chain.length > 0 ? this.getLatestBlock().index : 1000,
      totalBlocks: this.chain.length,
      totalTransactions: this.getAllTransactions().length,
      registeredDIDs: this.didRegistry.size,
      anchoredCredentials: this.credentialRegistry.size,
      revokedCredentials: this.revocationRegistry.size,
      networkStatus: 'HEALTHY',
      consensusEngine: 'RAFT Consensus (Simulated)',
      nodePeers: 4
    };
  }
}

module.exports = new BlockchainService();
