const dashboardService = require('../services/dashboard.service');

class DashboardController {
  async adminStats(req, res, next) {
    try {
      const stats = await dashboardService.getAdminStats();
      res.json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  }

  async sellerStats(req, res, next) {
    try {
      const stats = await dashboardService.getSellerStats(req.user.id);
      res.json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DashboardController();
