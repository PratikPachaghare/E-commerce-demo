import { Star, ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success("Added to your beauty bag");
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative bg-white rounded-t-[2rem] rounded-b-md overflow-hidden transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#FDFBF7]">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 mix-blend-multiply" 
          />
          
          {/* Quick Action Buttons (Appear on Hover) */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button 
                onClick={handleAddToCart}
                className="bg-stone-800 text-white p-3 rounded-full hover:bg-stone-700 transition shadow-lg"
                title="Add to Cart"
            >
                <ShoppingBag size={18} />
            </button>
            <button className="bg-white text-stone-800 p-3 rounded-full hover:bg-rose-50 transition shadow-lg border border-stone-100">
                <Heart size={18} />
            </button>
          </div>

          {/* New Tag */}
          <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-[10px] font-bold tracking-widest uppercase px-2 py-1 text-stone-600 rounded-sm">
            Pure
          </span>
        </div>

        {/* Product Info */}
        <div className="p-5 text-center">
            <div className="flex justify-center gap-0.5 mb-2 text-[#C6A87C]">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill={i < product.rating ? "currentColor" : "none"} strokeWidth={i < product.rating ? 0 : 1} />
                ))}
            </div>
            
            <h3 className="font-serif text-lg text-stone-800 font-medium leading-tight mb-1 group-hover:text-[#B08968] transition-colors">
                {product.name}
            </h3>
            
            <p className="text-xs text-stone-400 uppercase tracking-wide mb-3">{product.category}</p>
            
            <div className="flex items-center justify-center gap-3">
                <span className="font-medium text-stone-900">${product.price}</span>
                {product.oldPrice && (
                    <span className="text-sm text-stone-300 line-through decoration-stone-300">${product.oldPrice}</span>
                )}
            </div>
        </div>
      </div>
    </Link>
  );
}