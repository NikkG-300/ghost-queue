const express = require('express');
const router = express.Router();
const queueController = require('../controllers/queueController');

// Admin Routes
router.post('/create', queueController.createQueue);
router.post('/:queueId/call-next', queueController.callNext);
router.get('/:queueId/admin', queueController.getAdminData);

// User Routes
router.post('/:queueId/join', queueController.joinQueue);
router.get('/:queueId/status/:deviceId', queueController.getQueueStatus);

module.exports = router;