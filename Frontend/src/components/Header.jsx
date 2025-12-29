import { ShoppingCart, User, Search, Package, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Header() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      // Navigate to products page with search query
      navigate(`/products?search=${searchTerm}`);
      setSearchTerm(''); // Clear input
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-white p-2 rounded-lg group-hover:rotate-12 transition">
            <ShoppingBag size={20} />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            ShopLux
          </span>
        </Link>

        {/* Search Bar - Professional & Functional */}
        <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 w-1/3 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for products, brands and more..." 
            className="bg-transparent border-none outline-none ml-3 w-full text-sm text-gray-700 placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <Link to="/orders" className="hidden md:flex flex-col items-center text-gray-500 hover:text-primary transition gap-1">
            <Package size={20} />
            <span className="text-[10px] font-semibold uppercase tracking-wide">Orders</span>
          </Link>

          <Link to="/cart" className="relative text-gray-500 hover:text-primary transition">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white">
                {cart.length}
              </span>
            )}
          </Link>

          <Link to="/profile" className="text-gray-500 hover:text-primary transition">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                <User size={18} />
            </div>
          </Link>

           {/* Mobile Menu Button */}
           <button className="md:hidden text-gray-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
             {isMobileMenuOpen ? <X /> : <Menu />}
           </button>
        </div>
      </div>
      
      {/* Mobile Search (Visible only on mobile) */}
      <div className={`md:hidden px-4 pb-4 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
        <input 
            type="text" 
            placeholder="Search..." 
            className="w-full bg-gray-50 border p-2 rounded-lg"
            onKeyDown={handleSearch}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="mt-4 flex flex-col gap-2">
            <Link to="/orders" className="py-2 text-gray-600">My Orders</Link>
            <Link to="/products" className="py-2 text-gray-600">All Products</Link>
        </div>
      </div>
    </header>
  );
}

// Helper icon component needed for logo
import { ShoppingBag } from 'lucide-react';