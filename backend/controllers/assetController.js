const store = require('../data/store');

exports.getAssets = (req, res) => {
  try {
    const assets = store.getDigitalAssets();
    res.json({ success: true, count: assets.length, assets });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getAssetById = (req, res) => {
  try {
    const { id } = req.params;
    const asset = store.getDigitalAssetById(id);
    if (!asset) return res.status(404).json({ success: false, error: 'Digital asset not found' });
    res.json({ success: true, asset });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.updatePermissions = (req, res) => {
  try {
    const { id } = req.params;
    const { permissions, updatedBy } = req.body;
    if (!permissions || !Array.isArray(permissions)) {
      return res.status(400).json({ success: false, error: 'permissions array is required' });
    }

    const updated = store.updateAssetPermissions(id, permissions, updatedBy);
    res.json({
      success: true,
      message: 'Access permissions updated and anchored on blockchain ledger',
      asset: updated
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
