const userService = require('../services/user.service');

class UserController {
  async getAll(req, res, next) {
    try {
      const { page, limit, search, role } = req.query;
      const result = await userService.getAll({
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search,
        role,
      });
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const user = await userService.getById(parseInt(req.params.id));
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const user = await userService.update(parseInt(req.params.id), req.body);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await userService.delete(parseInt(req.params.id));
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();
