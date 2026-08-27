const express = require('express');
const router = express.Router();
const credentialController = require('../controllers/credentialController');

router.get('/', credentialController.getAllCredentials);
router.get('/:id', credentialController.getCredentialById);
router.post('/issue', credentialController.issueCredential);
router.post('/:id/revoke', credentialController.revokeCredential);

module.exports = router;
