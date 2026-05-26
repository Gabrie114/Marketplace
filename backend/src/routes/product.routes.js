const express = require('express');
const productController = require('../controllers/product.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

// Public routes
router.get('/', productController.getAll);
router.get('/categories', productController.getCategories);
router.get('/:id', productController.getById);

// Protected routes
router.post(
  '/',
  authenticate,
  authorize('SELLER', 'ADMIN'),
  upload.single('image'),
  productController.create
);
router.put(
  '/:id',
  authenticate,
  authorize('SELLER', 'ADMIN'),
  upload.single('image'),
  productController.update
);
router.delete(
  '/:id',
  authenticate,
  authorize('SELLER', 'ADMIN'),
  productController.delete
);

module.exports = router;
