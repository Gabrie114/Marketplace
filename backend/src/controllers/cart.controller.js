const cartService = require('../services/cart.service');

class CartController {
  async getCart(req, res, next) {
    try {
      const cart = await cartService.getCart(req.user.id);
      res.json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  async addItem(req, res, next) {
    try {
      const { productId, quantity } = req.body;
      const item = await cartService.addItem(req.user.id, parseInt(productId), parseInt(quantity) || 1);
      res.status(201).json({ success: true, data: item });
    } catch (error) {
      next(error);
    }
  }

  async updateItem(req, res, next) {
    try {
      const { quantity } = req.body;
      const item = await cartService.updateItem(
        req.user.id,
        parseInt(req.params.productId),
        parseInt(quantity)
      );
      res.json({ success: true, data: item });
    } catch (error) {
      next(error);
    }
  }

  async removeItem(req, res, next) {
    try {
      const result = await cartService.removeItem(req.user.id, parseInt(req.params.productId));
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async clearCart(req, res, next) {
    try {
      const result = await cartService.clearCart(req.user.id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CartController();
