const store = require('../data/store');
const blockchainService = require('../services/blockchainService');

exports.getDashboardAnalytics = (req, res) => {
  try {
    const creds = store.getAllCredentials();
    const assets = store.getDigitalAssets();
    const proofs = store.proofs;
    const reqs = store.getVerificationRequests();
    const txs = blockchainService.getAllTransactions();
    const blocks = blockchainService.getBlocks();

    const verifiedCreds = creds.filter(c => c.status === 'VERIFIED').length;
    const revokedCreds = creds.filter(c => c.status === 'REVOKED').length;

    const data = {
      overview: {
        totalUsers: store.getAllUsers().length,
        credentialsIssued: creds.length,
        credentialsVerified: verifiedCreds,
        credentialsRevoked: revokedCreds,
        activeDigitalAssets: assets.length,
        verificationRequests: reqs.length,
        proofsGenerated: proofs.length,
        blockchainTransactions: txs.length,
        blockHeight: blocks.length > 0 ? blocks[0].index : 1000
      },
      issuanceTimeline: [
        { month: 'Apr 2026', issued: 42, verified: 38 },
        { month: 'May 2026', issued: 65, verified: 59 },
        { month: 'Jun 2026', issued: 88, verified: 81 },
        { month: 'Jul 2026', issued: 124, verified: 118 },
        { month: 'Aug 2026', issued: 160, verified: 154 }
      ],
      credentialDistribution: [
        { name: 'Degree & Academic', value: 45, color: '#3b82f6' },
        { name: 'Professional Licensure', value: 25, color: '#10b981' },
        { name: 'National Identity', value: 20, color: '#6366f1' },
        { name: 'Property & Land Titles', value: 10, color: '#f59e0b' }
      ],
      privacyRatio: {
        totalClaimsProcessed: 840,
        claimsDisclosedSelective: 210,
        claimsProtectedKeptPrivate: 630,
        privacyProtectionRate: '75%'
      }
    };

    res.json({ success: true, analytics: data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
