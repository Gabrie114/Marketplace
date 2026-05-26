import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Store, Package, ShoppingCart, DollarSign } from 'lucide-react';
import api from '../../lib/api';
import { formatCurrency } from '../../lib/formatCurrency';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/admin');
      setStats(res.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { label: 'Total User', value: stats?.totalUsers, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Seller', value: stats?.totalSellers, icon: Store, color: 'bg-green-500' },
    { label: 'Total Produk', value: stats?.totalProducts, icon: Package, color: 'bg-purple-500' },
    { label: 'Total Order', value: stats?.totalOrders, icon: ShoppingCart, color: 'bg-orange-500' },
    { label: 'Revenue', value: formatCurrency(stats?.revenue || 0), icon: DollarSign, color: 'bg-emerald-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Admin</h1>

      {/* Navigation */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Link to="/admin/users" className="btn-secondary">Kelola Users</Link>
        <Link to="/admin/products" className="btn-secondary">Kelola Produk</Link>
        <Link to="/admin/orders" className="btn-secondary">Kelola Pesanan</Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pesanan Terbaru</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-2 text-gray-500">ID</th>
                <th className="text-left py-3 px-2 text-gray-500">User</th>
                <th className="text-left py-3 px-2 text-gray-500">Total</th>
                <th className="text-left py-3 px-2 text-gray-500">Status</th>
                <th className="text-left py-3 px-2 text-gray-500">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders?.map((order) => (
                <tr key={order.id} className="border-b border-gray-50">
                  <td className="py-3 px-2">#{order.id}</td>
                  <td className="py-3 px-2">{order.user?.name}</td>
                  <td className="py-3 px-2">{formatCurrency(order.totalPrice)}</td>
                  <td className="py-3 px-2">
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
