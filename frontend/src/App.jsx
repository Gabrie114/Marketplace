import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import useAuthStore from './stores/authStore';
import useCartStore from './stores/cartStore';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';

// Seller Pages
import SellerDashboard from './pages/seller/SellerDashboard';
import SellerProducts from './pages/seller/SellerProducts';
import SellerOrders from './pages/seller/SellerOrders';

function App() {
  const { user } = useAuthStore();
  const { fetchCart } = useCartStore();

  useEffect(() => {
    if (user?.role === 'USER') {
      fetchCart();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* User */}
        <Route path="/cart" element={
          <ProtectedRoute roles={['USER']}><Cart /></ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute roles={['USER']}><Orders /></ProtectedRoute>
        } />

        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute roles={['ADMIN']}><AdminUsers /></ProtectedRoute>
        } />
        <Route path="/admin/products" element={
          <ProtectedRoute roles={['ADMIN']}><AdminProducts /></ProtectedRoute>
        } />
        <Route path="/admin/orders" element={
          <ProtectedRoute roles={['ADMIN']}><AdminOrders /></ProtectedRoute>
        } />

        {/* Seller */}
        <Route path="/seller" element={
          <ProtectedRoute roles={['SELLER']}><SellerDashboard /></ProtectedRoute>
        } />
        <Route path="/seller/products" element={
          <ProtectedRoute roles={['SELLER']}><SellerProducts /></ProtectedRoute>
        } />
        <Route path="/seller/orders" element={
          <ProtectedRoute roles={['SELLER']}><SellerOrders /></ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;
