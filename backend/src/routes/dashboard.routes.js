const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authenticate);

router.get('/admin', authorize('ADMIN'), dashboardController.adminStats);
router.get('/seller', authorize('SELLER'), dashboardController.sellerStats);

module.exports = router;
