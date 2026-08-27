const store = require('../data/store');

exports.createProof = (req, res) => {
  try {
    const {
      credentialId,
      holderDid,
      verifierDid,
      verifierName,
      purpose,
      selectedClaimsKeys
    } = req.body;

    if (!credentialId || !selectedClaimsKeys || !Array.isArray(selectedClaimsKeys)) {
      return res.status(400).json({
        success: false,
        error: 'credentialId and selectedClaimsKeys (array) are required'
      });
    }

    const proof = store.createProof({
      credentialId,
      holderDid: holderDid || 'did:secureid:user:12345',
      verifierDid: verifierDid || 'did:secureid:verifier:abc',
      verifierName: verifierName || 'ABC Technologies',
      purpose: purpose || 'Verification of required claims',
      selectedClaimsKeys
    });

    res.status(201).json({
      success: true,
      message: 'Selective disclosure proof generated successfully',
      proof
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getProofById = (req, res) => {
  try {
    const { proofId } = req.params;
    const proof = store.getProofById(proofId);
    if (!proof) {
      return res.status(404).json({ success: false, error: 'Proof not found' });
    }
    res.json({ success: true, proof });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.verifyProof = (req, res) => {
  try {
    const { proofId } = req.body;
    if (!proofId) {
      return res.status(400).json({ success: false, error: 'proofId is required' });
    }

    const verificationResult = store.verifyProof(proofId.trim());

    if (!verificationResult.isValid) {
      return res.status(400).json({
        success: false,
        ...verificationResult
      });
    }

    res.json({
      success: true,
      ...verificationResult
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getVerificationRequests = (req, res) => {
  try {
    const requests = store.getVerificationRequests();
    res.json({ success: true, requests });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.createVerificationRequest = (req, res) => {
  try {
    const { verifierDid, verifierName, credentialType, purpose, requiredClaims, optionalClaims } = req.body;
    const newReq = store.createVerificationRequest({
      verifierDid: verifierDid || 'did:secureid:verifier:abc',
      verifierName: verifierName || 'ABC Technologies',
      credentialType: credentialType || 'Degree Credential',
      purpose: purpose || 'Candidate identity and education verification',
      requiredClaims: requiredClaims || ['degree', 'institution'],
      optionalClaims: optionalClaims || []
    });

    res.status(201).json({ success: true, request: newReq });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
