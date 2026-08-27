const store = require('../data/store');

exports.getAuditLogs = (req, res) => {
  try {
    const logs = store.getAuditLogs();
    res.json({ success: true, count: logs.length, logs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
