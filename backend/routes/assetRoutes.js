const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');

router.get('/', assetController.getAssets);
router.get('/:id', assetController.getAssetById);
router.put('/:id/permissions', assetController.updatePermissions);

module.exports = router;
