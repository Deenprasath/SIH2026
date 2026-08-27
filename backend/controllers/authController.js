const store = require('../data/store');

exports.getUsers = (req, res) => {
  try {
    const users = store.getAllUsers();
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getUserByRole = (req, res) => {
  try {
    const { role } = req.params;
    const user = store.getUserByRole(role);
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getUserByDid = (req, res) => {
  try {
    const { did } = req.params;
    const user = store.getUserByDid(did);
    if (!user) return res.status(404).json({ success: false, error: 'User DID not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
