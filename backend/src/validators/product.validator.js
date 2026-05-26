const { z } = require('zod');

const productSchema = z.object({
  name: z.string().min(2, 'Nama produk minimal 2 karakter'),
  price: z.coerce.number().positive('Harga harus lebih dari 0'),
  stock: z.coerce.number().int().min(0, 'Stok tidak boleh negatif'),
  description: z.string().optional(),
  category: z.string().optional(),
});

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    const errors = error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return res.status(400).json({ success: false, message: 'Validasi gagal', errors });
  }
};

module.exports = { productSchema, validate };
