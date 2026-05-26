const express = require('express');
const orderController = require('../controllers/order.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authenticate);

// User routes
router.post('/', authorize('USER'), orderController.create);
router.get('/my-orders', authorize('USER'), orderController.getMyOrders);

// Seller routes
router.get('/seller', authorize('SELLER'), orderController.getSellerOrders);

// Admin routes
router.get('/', authorize('ADMIN'), orderController.getAll);
router.put('/:id/status', authorize('ADMIN', 'SELLER'), orderController.updateStatus);

module.exports = router;
