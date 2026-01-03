import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, ArrowRight, Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1B] text-[#E5E0D8]">
      
      {/* Top Section: Newsletter */}
      <div className="border-b border-white/10">
         <div className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
                <h3 className="font-serif text-3xl mb-2 text-white">Join the Circle</h3>
                <p className="text-stone-400 font-light">Sign up for exclusive organic skincare tips, new launches, and 10% off your first order.</p>
            </div>
            <div className="md:w-1/2 w-full max-w-md">
                <form className="flex border-b border-white/30 pb-2">
                    <input 
                        type="email" 
                        placeholder="Your email address" 
                        className="bg-transparent w-full outline-none text-white placeholder-stone-500"
                    />
                    <button type="button" className="text-white hover:text-[#B08968] transition uppercase text-xs font-bold tracking-widest">
                        Subscribe
                    </button>
                </form>
            </div>
         </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Brand Info */}
            <div className="space-y-6">
                <Link to="/" className="text-2xl font-serif text-white block">PURA.</Link>
                <p className="text-sm text-stone-400 leading-relaxed">
                    Dedicated to providing the purest, ethically sourced natural beauty products. Sustainable, clean, and effective.
                </p>
                <div className="flex items-center gap-2 text-[#B08968]">
                    <Leaf size={16} /> 
                    <span className="text-xs uppercase tracking-widest font-bold">Carbon Neutral</span>
                </div>
            </div>

            {/* Links Columns */}
            <div>
                <h4 className="text-white font-serif mb-6">Shop</h4>
                <ul className="space-y-4 text-sm text-stone-400">
                    <li><Link to="/products" className="hover:text-white transition">All Products</Link></li>
                    <li><Link to="/products" className="hover:text-white transition">Best Sellers</Link></li>
                    <li><Link to="/products" className="hover:text-white transition">New Arrivals</Link></li>
                    <li><Link to="/products" className="hover:text-white transition">Gift Sets</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-serif mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-stone-400">
                    <li><Link to="#" className="hover:text-white transition">Shipping & Returns</Link></li>
                    <li><Link to="#" className="hover:text-white transition">FAQ</Link></li>
                    <li><Link to="#" className="hover:text-white transition">Contact Us</Link></li>
                    <li><Link to="#" className="hover:text-white transition">Store Locator</Link></li>
                </ul>
            </div>

            {/* Socials */}
            <div>
                <h4 className="text-white font-serif mb-6">Follow Us</h4>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                        <Instagram size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                        <Facebook size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
                        <Twitter size={18} />
                    </a>
                </div>
            </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black py-6 border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 gap-4">
            <p>&copy; 2025 PURA Organic Store. All rights reserved.</p>
            <div className="flex gap-6">
                <Link to="#" className="hover:text-white">Privacy Policy</Link>
                <Link to="#" className="hover:text-white">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}