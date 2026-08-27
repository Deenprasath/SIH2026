const express = require('express');
const router = express.Router();
const proofController = require('../controllers/proofController');

router.post('/generate', proofController.createProof);
router.post('/verify', proofController.verifyProof);
router.get('/requests', proofController.getVerificationRequests);
router.post('/requests', proofController.createVerificationRequest);
router.get('/:proofId', proofController.getProofById);

module.exports = router;
