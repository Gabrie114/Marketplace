import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, DollarSign } from 'lucide-react';
import api from '../../lib/api';
import { formatCurrency } from '../../lib/formatCurrency';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function SellerDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/seller');
      setStats(res.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { label: 'Total Produk', value: stats?.totalProducts, icon: Package, color: 'bg-blue-500' },
    { label: 'Total Pesanan', value: stats?.totalOrders, icon: ShoppingCart, color: 'bg-purple-500' },
    { label: 'Pendapatan', value: formatCurrency(stats?.revenue || 0), icon: DollarSign, color: 'bg-emerald-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Seller</h1>

      {/* Navigation */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Link to="/seller/products" className="btn-secondary">Produk Saya</Link>
        <Link to="/seller/orders" className="btn-secondary">Pesanan Masuk</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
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
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pesanan Masuk Terbaru</h2>
        {stats?.recentOrders?.length === 0 ? (
          <p className="text-gray-500">Belum ada pesanan</p>
        ) : (
          <div className="space-y-3">
            {stats?.recentOrders?.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <span className="font-medium">Order #{order.id}</span>
                  <span className="text-sm text-gray-500 ml-2">- {order.user?.name}</span>
                </div>
                <span className="font-bold text-primary-600">{formatCurrency(order.totalPrice)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
