import { useState, useEffect } from 'react';
import { Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { formatCurrency } from '../../lib/formatCurrency';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (search) params.search = search;
      const res = await api.get('/products', { params });
      setProducts(res.data.data.products);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Produk berhasil dihapus');
      fetchProducts();
    } catch (error) {
      toast.error('Gagal menghapus produk');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Kelola Produk</h1>

      <form onSubmit={(e) => { e.preventDefault(); fetchProducts(); }} className="flex gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk..."
          className="input-field w-64"
        />
        <button type="submit" className="btn-primary">
          <Search className="h-4 w-4" />
        </button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 text-gray-500">Produk</th>
              <th className="text-left py-3 px-4 text-gray-500">Seller</th>
              <th className="text-left py-3 px-4 text-gray-500">Harga</th>
              <th className="text-left py-3 px-4 text-gray-500">Stok</th>
              <th className="text-left py-3 px-4 text-gray-500">Kategori</th>
              <th className="text-left py-3 px-4 text-gray-500">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-gray-100">
                <td className="py-3 px-4 font-medium">{product.name}</td>
                <td className="py-3 px-4 text-gray-500">{product.seller?.name}</td>
                <td className="py-3 px-4">{formatCurrency(product.price)}</td>
                <td className="py-3 px-4">{product.stock}</td>
                <td className="py-3 px-4">{product.category || '-'}</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
