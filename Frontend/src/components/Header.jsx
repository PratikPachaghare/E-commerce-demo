import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function Header() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleScroll = () => { setIsScrolled(window.scrollY > 20); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- SEARCH FUNCTION ---
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
        // Navigate to products page with search query
        navigate(`/products?search=${searchValue}`);
        setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <div className="bg-[#3D3A37] text-[#E6D4B9] text-center text-xs py-2 uppercase tracking-widest font-bold">
        Free Shipping on all organic orders over $75
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-[#FDFBF7] py-5'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          <button className="md:hidden text-stone-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600 tracking-wide">
            <Link to="/products" className="hover:text-stone-900 transition">Shop</Link>
            <Link to="/products?cat=skincare" className="hover:text-stone-900 transition">Skincare</Link>
            <Link to="/products?cat=body" className="hover:text-stone-900 transition">Body</Link>
            <Link to="/about" className="hover:text-stone-900 transition">Our Story</Link>
          </nav>

          <Link to="/" className="text-3xl font-serif font-medium text-stone-900 tracking-tight text-center md:absolute md:left-1/2 md:-translate-x-1/2">
            PURA<span className="text-[#B08968]">.</span>
          </Link>

          <div className="flex items-center gap-5">
            
            {/* ACTIVE SEARCH INPUT */}
            <div className="hidden sm:flex items-center border border-stone-200 rounded-full px-3 py-1.5 bg-stone-50 focus-within:border-[#B08968] focus-within:ring-1 focus-within:ring-[#B08968] transition group">
                <Search size={16} className="text-stone-400 group-focus-within:text-[#B08968]" />
                <input 
                    type="text" 
                    placeholder="Search..." 
                    className="bg-transparent border-none outline-none text-sm ml-2 w-24 focus:w-40 transition-all text-stone-600 placeholder:text-stone-400"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={handleSearch}
                />
            </div>
            
            <Link to="/orders" title="My Orders" className="text-stone-600 hover:text-stone-900 transition hidden sm:block">
                <Package size={20} strokeWidth={1.5} />
            </Link>
            
            <Link to="/profile" className="text-stone-600 hover:text-stone-900 transition hidden sm:block">
               <User size={20} strokeWidth={1.5} />
            </Link>

            <Link to="/cart" className="relative text-stone-800 hover:text-[#B08968] transition">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cart.length > 0 && (
                 <span className="absolute -top-1 -right-1 bg-[#B08968] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                   {cart.length}
                 </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
           <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-stone-100 p-6 flex flex-col gap-4 shadow-xl animate-fade-in-down">
              {/* Mobile Search Input */}
              <div className="flex items-center border border-stone-200 rounded-lg px-3 py-2 bg-stone-50">
                  <Search size={18} className="text-stone-400" />
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="bg-transparent border-none outline-none text-sm ml-2 w-full text-stone-600"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={handleSearch}
                  />
              </div>

              <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-stone-800 border-b pb-2">Shop All</Link>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-stone-800 border-b pb-2">My Orders</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif text-stone-800 border-b pb-2">Our Story</Link>
           </div>
        )}
      </header>
    </>
  );
}