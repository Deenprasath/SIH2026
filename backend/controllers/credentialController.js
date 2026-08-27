const store = require('../data/store');
const blockchainService = require('../services/blockchainService');

exports.getAllCredentials = (req, res) => {
  try {
    const { holderDid, issuerDid } = req.query;
    let list = store.getAllCredentials();
    if (holderDid) {
      list = list.filter(c => c.holderDid === holderDid);
    }
    if (issuerDid) {
      list = list.filter(c => c.issuerDid === issuerDid);
    }
    res.json({ success: true, count: list.length, credentials: list });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getCredentialById = (req, res) => {
  try {
    const { id } = req.params;
    const cred = store.getCredentialById(id);
    if (!cred) return res.status(404).json({ success: false, error: 'Credential not found' });
    
    // Check ledger status
    const ledgerStatus = blockchainService.checkCredentialStatus(id);

    res.json({
      success: true,
      credential: cred,
      ledgerStatus
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.issueCredential = (req, res) => {
  try {
    const {
      holderName,
      holderDid,
      issuerDid,
      issuerName,
      type,
      title,
      category,
      claims,
      expiresAt
    } = req.body;

    if (!holderName || !claims) {
      return res.status(400).json({
        success: false,
        error: 'holderName and claims object are required'
      });
    }

    const result = store.issueCredential({
      holderName,
      holderDid: holderDid || 'did:secureid:user:12345',
      issuerDid: issuerDid || 'did:secureid:issuer:sathyabama',
      issuerName: issuerName || 'Sathyabama Institute of Science and Technology',
      type: type || 'Degree Credential',
      title: title || `${type || 'Degree'} for ${holderName}`,
      category: category || 'Education',
      claims,
      expiresAt
    });

    res.status(201).json({
      success: true,
      message: 'Credential issued successfully and anchored on blockchain ledger',
      ...result
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.revokeCredential = (req, res) => {
  try {
    const { id } = req.params;
    const { reason, issuerDid } = req.body;

    const result = store.revokeCredential(
      id,
      reason || 'Administrative revocation',
      issuerDid || 'did:secureid:issuer:sathyabama'
    );

    res.json({
      success: true,
      message: 'Credential revoked and status updated on blockchain ledger',
      ...result
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
