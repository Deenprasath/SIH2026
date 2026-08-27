const API_BASE = '/api';

async function fetchJson(url, options = {}) {
  try {
    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(`API Error on ${url}:`, err);
    throw err;
  }
}

export const api = {
  // Health
  checkHealth: () => fetchJson(`${API_BASE}/health`),

  // Auth / Users
  getUsers: () => fetchJson(`${API_BASE}/auth/users`),
  getUserByRole: (role) => fetchJson(`${API_BASE}/auth/user/role/${role}`),
  getUserByDid: (did) => fetchJson(`${API_BASE}/auth/user/did/${did}`),

  // Credentials
  getCredentials: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchJson(`${API_BASE}/credentials${query ? `?${query}` : ''}`);
  },
  getCredentialById: (id) => fetchJson(`${API_BASE}/credentials/${id}`),
  issueCredential: (data) => fetchJson(`${API_BASE}/credentials/issue`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  revokeCredential: (id, reason, issuerDid) => fetchJson(`${API_BASE}/credentials/${id}/revoke`, {
    method: 'POST',
    body: JSON.stringify({ reason, issuerDid })
  }),

  // Selective Disclosure Proofs
  generateProof: (data) => fetchJson(`${API_BASE}/proofs/generate`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  getProofById: (proofId) => fetchJson(`${API_BASE}/proofs/${proofId}`),
  verifyProof: (proofId) => fetchJson(`${API_BASE}/proofs/verify`, {
    method: 'POST',
    body: JSON.stringify({ proofId })
  }),
  getVerificationRequests: () => fetchJson(`${API_BASE}/proofs/requests`),
  createVerificationRequest: (data) => fetchJson(`${API_BASE}/proofs/requests`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  // Blockchain Ledger
  getBlockchainStats: () => fetchJson(`${API_BASE}/blockchain/stats`),
  getBlocks: () => fetchJson(`${API_BASE}/blockchain/blocks`),
  getBlock: (id) => fetchJson(`${API_BASE}/blockchain/blocks/${id}`),
  getTransactions: () => fetchJson(`${API_BASE}/blockchain/transactions`),
  getTransaction: (txId) => fetchJson(`${API_BASE}/blockchain/transactions/${txId}`),
  getDIDs: () => fetchJson(`${API_BASE}/blockchain/dids`),
  resolveDID: (did) => fetchJson(`${API_BASE}/blockchain/dids/${did}`),
  verifyHash: (credentialId, hash) => fetchJson(`${API_BASE}/blockchain/verify-hash`, {
    method: 'POST',
    body: JSON.stringify({ credentialId, hash })
  }),

  // Digital Assets & RBAC
  getDigitalAssets: () => fetchJson(`${API_BASE}/assets`),
  getDigitalAssetById: (id) => fetchJson(`${API_BASE}/assets/${id}`),
  updateAssetPermissions: (id, permissions, updatedBy) => fetchJson(`${API_BASE}/assets/${id}/permissions`, {
    method: 'PUT',
    body: JSON.stringify({ permissions, updatedBy })
  }),

  // Audit Logs
  getAuditLogs: () => fetchJson(`${API_BASE}/audit`),

  // Analytics
  getAnalytics: () => fetchJson(`${API_BASE}/analytics`)
};
