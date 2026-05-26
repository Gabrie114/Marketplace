const productService = require('../services/product.service');

class ProductController {
  async getAll(req, res, next) {
    try {
      const { page, limit, search, category, sellerId } = req.query;
      const result = await productService.getAll({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 12,
        search,
        category,
        sellerId: sellerId ? parseInt(sellerId) : undefined,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const product = await productService.getById(parseInt(req.params.id));
      res.json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = {
        name: req.body.name,
        price: parseFloat(req.body.price),
        stock: parseInt(req.body.stock) || 0,
        description: req.body.description,
        category: req.body.category,
      };
      if (req.file) {
        data.image = `/uploads/${req.file.filename}`;
      }
      const product = await productService.create(data, req.user.id);
      res.status(201).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = {};
      if (req.body.name) data.name = req.body.name;
      if (req.body.price) data.price = parseFloat(req.body.price);
      if (req.body.stock !== undefined) data.stock = parseInt(req.body.stock);
      if (req.body.description) data.description = req.body.description;
      if (req.body.category) data.category = req.body.category;
      if (req.file) data.image = `/uploads/${req.file.filename}`;

      const product = await productService.update(parseInt(req.params.id), data, req.user);
      res.json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await productService.delete(parseInt(req.params.id), req.user);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getCategories(req, res, next) {
    try {
      const categories = await productService.getCategories();
      res.json({ success: true, data: categories });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductController();
