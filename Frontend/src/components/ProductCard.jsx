import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group bg-white rounded-lg border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full relative">
      
      {/* Discount Badge (Mock) */}
      <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-sm">
        -20%
      </div>

      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        
        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 gap-2">
            <button 
                onClick={handleAddToCart}
                className="bg-white text-gray-900 p-2 rounded-full hover:bg-primary hover:text-white transition transform hover:scale-110"
                title="Add to Cart"
            >
                <ShoppingCart size={18} />
            </button>
            <div className="bg-white text-gray-900 p-2 rounded-full hover:bg-primary hover:text-white transition transform hover:scale-110">
                <Eye size={18} />
            </div>
        </div>
      </div>
      
      {/* Content - Compact Padding */}
      <div className="p-3 flex flex-col flex-grow">
        <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wider">{product.category}</p>
        <h3 className="font-medium text-gray-800 text-sm mb-1 truncate leading-tight group-hover:text-primary">{product.name}</h3>
        
        <div className="mt-auto pt-2 flex items-center justify-between">
           <div className="flex flex-col">
             <span className="text-xs text-gray-400 line-through">${(product.price * 1.2).toFixed(2)}</span>
             <span className="text-lg font-bold text-gray-900">${product.price}</span>
           </div>
           <div className="flex text-yellow-400 text-xs">
             {'★'.repeat(Math.round(product.rating))}
             <span className="text-gray-300">{'★'.repeat(5 - Math.round(product.rating))}</span>
           </div>
        </div>
      </div>
    </Link>
  );
}