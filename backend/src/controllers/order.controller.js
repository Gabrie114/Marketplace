const orderService = require('../services/order.service');

class OrderController {
  async create(req, res, next) {
    try {
      const order = await orderService.create(req.user.id);
      res.status(201).json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  }

  async getMyOrders(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await orderService.getByUser(req.user.id, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const { page, limit, status } = req.query;
      const result = await orderService.getAll({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        status,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getSellerOrders(req, res, next) {
    try {
      const { page, limit } = req.query;
      const result = await orderService.getSellerOrders(req.user.id, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status } = req.body;
      const order = await orderService.updateStatus(parseInt(req.params.id), status);
      res.json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
