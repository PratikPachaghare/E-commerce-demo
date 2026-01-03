import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, addToCart, updateQuantity } = useCart(); 
  // Note: I included addToCart/updateQuantity. Ensure your Context supports these.
  
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + shipping;

  // Handler to safely manage quantity
  const handleQuantityChange = (item, change) => {
    // If you have a specific updateQuantity function in context:
    if (updateQuantity) {
        updateQuantity(item.id, change);
    } else {
        // Fallback if updateQuantity isn't defined
        if (change > 0) addToCart(item);
        // (Decrementing requires specific context logic, usually)
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#FDFBF7] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag size={40} className="text-stone-300" />
        </div>
        <h2 className="text-3xl font-serif text-[#1C1C1B] mb-2">Your Cart is Empty</h2>
        <p className="text-stone-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Explore our collection to find your new favorites.</p>
        <Link to="/products" className="bg-[#1C1C1B] text-[#E6D4B9] px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone-800 transition shadow-lg hover:shadow-xl hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans py-12">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl md:text-4xl font-serif text-[#1C1C1B]">Shopping Cart</h1>
            <span className="text-stone-500 text-sm font-medium">{cart.length} Items</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* LEFT: Cart Items List */}
          <div className="lg:w-2/3 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="group flex gap-6 bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition duration-300">
                
                {/* Image */}
                <div className="w-24 h-24 md:w-32 md:h-32 bg-[#F9F9F9] rounded-xl flex-shrink-0 p-2 border border-stone-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-serif text-lg md:text-xl text-[#1C1C1B] mb-1">{item.name}</h3>
                        <p className="text-xs text-stone-400 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <p className="font-bold text-lg text-[#1C1C1B]">${item.price}</p>
                  </div>

                  <div className="flex justify-between items-end mt-4">
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 bg-[#F5F5F0] rounded-full px-4 py-2">
                        <button 
                            onClick={() => handleQuantityChange(item, -1)} 
                            disabled={item.quantity <= 1}
                            className="text-stone-500 hover:text-[#1C1C1B] disabled:opacity-30 transition"
                        >
                            <Minus size={16}/>
                        </button>
                        <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                            onClick={() => handleQuantityChange(item, 1)} 
                            className="text-stone-500 hover:text-[#1C1C1B] transition"
                        >
                            <Plus size={16}/>
                        </button>
                    </div>

                    {/* Remove Button */}
                    <button 
                        onClick={() => removeFromCart(item.id)} 
                        className="text-stone-400 hover:text-red-500 text-sm font-medium flex items-center gap-1 transition-colors"
                    >
                        <Trash2 size={16} /> <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <Link to="/products" className="inline-flex items-center gap-2 text-stone-500 hover:text-[#B08968] font-medium mt-4 transition">
                <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100 sticky top-24">
              <h2 className="font-serif text-2xl text-[#1C1C1B] mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-stone-600 mb-6">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-[#1C1C1B]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span>Shipping</span>
                    <span className="text-xs bg-stone-100 px-2 py-1 rounded text-stone-500">
                        {shipping === 0 ? 'Free Shipping Applied' : 'Standard Rate'}
                    </span>
                    <span className="font-bold text-[#1C1C1B]">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-$0.00</span>
                </div>
              </div>

              <div className="border-t border-dashed border-stone-200 pt-6 mb-8">
                <div className="flex justify-between items-end">
                    <span className="font-serif text-xl text-[#1C1C1B]">Total</span>
                    <span className="font-serif text-3xl font-bold text-[#B08968]">${total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-stone-400 mt-2 text-right">Including VAT</p>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')} 
                className="w-full bg-[#1C1C1B] text-[#E6D4B9] py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-stone-800 transition shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-stone-400">
                 <ShieldCheck size={14} /> Secure Checkout
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}