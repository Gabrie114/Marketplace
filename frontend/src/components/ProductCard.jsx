import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../lib/formatCurrency';
import useAuthStore from '../stores/authStore';
import useCartStore from '../stores/cartStore';

export default function ProductCard({ product }) {
  const { user } = useAuthStore();
  const { addItem } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="card group hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {product.image ? (
          <img
            src={`http://localhost:5000${product.image}`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Store className="h-16 w-16" />
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.seller?.name}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary-600">
            {formatCurrency(product.price)}
          </span>
          {user?.role === 'USER' && product.stock > 0 && (
            <button
              onClick={handleAddToCart}
              className="p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          )}
        </div>
        {product.stock === 0 && (
          <span className="text-xs text-red-500 font-medium">Stok Habis</span>
        )}
      </div>
    </Link>
  );
}

function Store(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  );
}
