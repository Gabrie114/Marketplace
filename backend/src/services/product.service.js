const prisma = require('../config/database');

class ProductService {
  async getAll({ page = 1, limit = 12, search, category, sellerId }) {
    const skip = (page - 1) * limit;
    const where = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (category) {
      where.category = category;
    }
    if (sellerId) {
      where.sellerId = sellerId;
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          seller: { select: { id: true, name: true } },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getById(id) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        seller: { select: { id: true, name: true } },
      },
    });
    if (!product) throw { status: 404, message: 'Produk tidak ditemukan' };
    return product;
  }

  async create(data, sellerId) {
    const product = await prisma.product.create({
      data: { ...data, sellerId },
      include: { seller: { select: { id: true, name: true } } },
    });
    return product;
  }

  async update(id, data, user) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw { status: 404, message: 'Produk tidak ditemukan' };

    // Seller can only update their own products
    if (user.role === 'SELLER' && product.sellerId !== user.id) {
      throw { status: 403, message: 'Anda tidak memiliki akses untuk mengedit produk ini' };
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data,
      include: { seller: { select: { id: true, name: true } } },
    });
    return updatedProduct;
  }

  async delete(id, user) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw { status: 404, message: 'Produk tidak ditemukan' };

    if (user.role === 'SELLER' && product.sellerId !== user.id) {
      throw { status: 403, message: 'Anda tidak memiliki akses untuk menghapus produk ini' };
    }

    await prisma.product.delete({ where: { id } });
    return { message: 'Produk berhasil dihapus' };
  }

  async getCategories() {
    const categories = await prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
      where: { category: { not: null } },
    });
    return categories.map((c) => c.category);
  }
}

module.exports = new ProductService();
