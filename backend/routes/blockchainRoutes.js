const express = require('express');
const router = express.Router();
const blockchainController = require('../controllers/blockchainController');

router.get('/stats', blockchainController.getStats);
router.get('/blocks', blockchainController.getBlocks);
router.get('/blocks/:id', blockchainController.getBlock);
router.get('/transactions', blockchainController.getTransactions);
router.get('/transactions/:txId', blockchainController.getTransaction);
router.get('/dids', blockchainController.getDIDs);
router.get('/dids/:did', blockchainController.resolveDID);
router.post('/verify-hash', blockchainController.verifyHash);

module.exports = router;
