import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, CreditCard, Truck, CheckCircle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart, placeOrder } = useCart(); 
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Calculate Total
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal; 

  const [formData, setFormData] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', zip: '', phone: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Payment Processing
    setTimeout(() => {
      setLoading(false);
      
      // 1. Call Context to save order and clear cart
      placeOrder(); 
      
      // 2. Success Message
      toast.success("Payment Successful! Order Placed.");
      
      // 3. Navigate to Order History Page
      // navigate('/orders'); 
    }, 2000);
  };

  // If cart is empty, force navigation back to shop
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center space-y-4 font-serif">
        <Truck size={48} className="text-[#B08968] mb-2 opacity-50"/>
        <h2 className="text-3xl text-[#1C1C1B]">Your cart is empty</h2>
        <Link to="/" className="text-[#B08968] font-bold underline underline-offset-4 hover:text-[#1C1C1B] transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C1C1B]">
      
      {/* Navbar */}
      <div className="border-b border-[#E6D4B9]/30 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/cart" className="flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-[#1C1C1B] transition">
                <ArrowLeft size={18} /> Back to Cart
            </Link>
            <div className="font-serif text-2xl tracking-wide font-bold">LUXE.</div>
            <div className="flex items-center gap-2 text-stone-400 text-xs uppercase tracking-widest font-bold">
                <Lock size={12} /> Secure Checkout
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-10">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* --- LEFT COLUMN: FORMS --- */}
            <div className="lg:col-span-7 space-y-12">
                
                {/* 1. Contact */}
                <section>
                    <h3 className="font-serif text-2xl mb-6 flex items-center justify-between">
                        Contact Information <span className="text-xs font-sans text-stone-400">STEP 1 OF 3</span>
                    </h3>
                    <div className="space-y-4">
                        <input required type="email" name="email" placeholder="Email Address" 
                            className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange}/>
                    </div>
                </section>

                {/* 2. Shipping */}
                <section>
                    <h3 className="font-serif text-2xl mb-6 flex items-center justify-between">
                        Shipping Address <span className="text-xs font-sans text-stone-400">STEP 2 OF 3</span>
                    </h3>
                    <div className="grid grid-cols-2 gap-6">
                        <input required name="firstName" placeholder="First Name" className="col-span-1 bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange} />
                        <input required name="lastName" placeholder="Last Name" className="col-span-1 bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange} />
                        <input required name="address" placeholder="Address" className="col-span-2 bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange} />
                        <input required name="city" placeholder="City" className="col-span-1 bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange} />
                        <input required name="zip" placeholder="Postal Code" className="col-span-1 bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#B08968]" onChange={handleInputChange} />
                    </div>
                </section>

                {/* 3. Payment */}
          

                <button onClick={() => navigate('/payment')} disabled={loading} className="w-full bg-[#1C1C1B] text-[#E6D4B9] py-4 rounded-full font-bold text-lg hover:bg-stone-800 transition shadow-lg disabled:opacity-70 flex items-center justify-center gap-2">
                    {loading ? 'payment...' : `Pay $${total.toFixed(2)}`}
                </button>
            </div>

            {/* --- RIGHT COLUMN: SUMMARY --- */}
            <div className="lg:col-span-5">
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#E6D4B9]/30 sticky top-28">
                    <h3 className="font-serif text-xl mb-6 text-[#1C1C1B]">Order Summary</h3>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
                        {cart.map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-center">
                                <div className="w-16 h-16 bg-[#FDFBF7] rounded border border-stone-100 p-1">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm text-[#1C1C1B]">{item.name}</h4>
                                    <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                                </div>
                                <span className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-dashed border-stone-300 pt-6 mt-6 flex justify-between items-end">
                        <span className="font-serif text-xl">Total</span>
                        <span className="font-serif text-3xl font-bold text-[#B08968]">${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

        </form>
      </div>
    </div>
  );
}