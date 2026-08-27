const blockchainService = require('../services/blockchainService');

exports.getStats = (req, res) => {
  try {
    const stats = blockchainService.getStats();
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getBlocks = (req, res) => {
  try {
    const blocks = blockchainService.getBlocks();
    res.json({ success: true, count: blocks.length, blocks });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getBlock = (req, res) => {
  try {
    const { id } = req.params;
    const block = blockchainService.getBlock(id);
    if (!block) return res.status(404).json({ success: false, error: 'Block not found' });
    res.json({ success: true, block });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getTransactions = (req, res) => {
  try {
    const transactions = blockchainService.getAllTransactions();
    res.json({ success: true, count: transactions.length, transactions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getTransaction = (req, res) => {
  try {
    const { txId } = req.params;
    const tx = blockchainService.getTransaction(txId);
    if (!tx) return res.status(404).json({ success: false, error: 'Transaction not found' });
    res.json({ success: true, transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getDIDs = (req, res) => {
  try {
    const dids = blockchainService.getAllDIDs();
    res.json({ success: true, count: dids.length, dids });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.resolveDID = (req, res) => {
  try {
    const { did } = req.params;
    const record = blockchainService.resolveDID(did);
    if (!record) return res.status(404).json({ success: false, error: 'DID record not registered on ledger' });
    res.json({ success: true, didRecord: record });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.verifyHash = (req, res) => {
  try {
    const { credentialId, hash } = req.body;
    if (!credentialId || !hash) {
      return res.status(400).json({ success: false, error: 'credentialId and hash are required' });
    }
    const result = blockchainService.verifyCredentialHash(credentialId, hash);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
