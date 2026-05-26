const prisma = require('../config/database');

class CartService {
  async getCart(userId) {
    const items = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          include: { seller: { select: { id: true, name: true } } },
        },
      },
    });

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    return { items, total };
  }

  async addItem(userId, productId, quantity = 1) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw { status: 404, message: 'Produk tidak ditemukan' };
    if (product.stock < quantity) throw { status: 400, message: 'Stok tidak mencukupi' };

    const existingItem = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (product.stock < newQuantity) throw { status: 400, message: 'Stok tidak mencukupi' };

      return prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
        include: { product: true },
      });
    }

    return prisma.cartItem.create({
      data: { userId, productId, quantity },
      include: { product: true },
    });
  }

  async updateItem(userId, productId, quantity) {
    const item = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (!item) throw { status: 404, message: 'Item tidak ditemukan di keranjang' };

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: item.id } });
      return { message: 'Item dihapus dari keranjang' };
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (product.stock < quantity) throw { status: 400, message: 'Stok tidak mencukupi' };

    return prisma.cartItem.update({
      where: { id: item.id },
      data: { quantity },
      include: { product: true },
    });
  }

  async removeItem(userId, productId) {
    const item = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (!item) throw { status: 404, message: 'Item tidak ditemukan di keranjang' };

    await prisma.cartItem.delete({ where: { id: item.id } });
    return { message: 'Item dihapus dari keranjang' };
  }

  async clearCart(userId) {
    await prisma.cartItem.deleteMany({ where: { userId } });
    return { message: 'Keranjang dikosongkan' };
  }
}

module.exports = new CartService();
