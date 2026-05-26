const prisma = require('../config/database');

class DashboardService {
  async getAdminStats() {
    const [totalUsers, totalSellers, totalProducts, totalOrders, recentOrders, revenue] =
      await Promise.all([
        prisma.user.count({ where: { role: 'USER' } }),
        prisma.user.count({ where: { role: 'SELLER' } }),
        prisma.product.count(),
        prisma.order.count(),
        prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            user: { select: { name: true } },
          },
        }),
        prisma.order.aggregate({
          _sum: { totalPrice: true },
          where: { status: { not: 'CANCELLED' } },
        }),
      ]);

    return {
      totalUsers,
      totalSellers,
      totalProducts,
      totalOrders,
      revenue: revenue._sum.totalPrice || 0,
      recentOrders,
    };
  }

  async getSellerStats(sellerId) {
    const [totalProducts, totalOrders, revenue, recentOrders] = await Promise.all([
      prisma.product.count({ where: { sellerId } }),
      prisma.order.count({
        where: { items: { some: { product: { sellerId } } } },
      }),
      prisma.orderItem.aggregate({
        _sum: { price: true },
        where: {
          product: { sellerId },
          order: { status: { not: 'CANCELLED' } },
        },
      }),
      prisma.order.findMany({
        take: 5,
        where: { items: { some: { product: { sellerId } } } },
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true } },
          items: {
            where: { product: { sellerId } },
            include: { product: { select: { name: true } } },
          },
        },
      }),
    ]);

    return {
      totalProducts,
      totalOrders,
      revenue: revenue._sum.price || 0,
      recentOrders,
    };
  }
}

module.exports = new DashboardService();
