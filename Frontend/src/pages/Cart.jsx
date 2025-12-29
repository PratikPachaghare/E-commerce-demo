import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded shadow">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Cart Items */}
      <div className="md:w-2/3 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-4 border p-4 rounded bg-white shadow-sm">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-contain" />
            <div className="flex-1">
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-gray-500 text-sm">${item.price}</p>
              <div className="flex items-center gap-4 mt-4">
                 <div className="flex items-center border rounded">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 px-2 hover:bg-gray-100"><Minus size={16}/></button>
                    <span className="px-2 font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 px-2 hover:bg-gray-100"><Plus size={16}/></button>
                 </div>
                 <button onClick={() => removeFromCart(item.id)} className="text-red-500 flex items-center gap-1 text-sm font-bold hover:underline">
                    <Trash2 size={16} /> Remove
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Price Details */}
      <div className="md:w-1/3 h-fit bg-white p-6 rounded shadow-sm border">
        <h2 className="text-xl font-bold border-b pb-4 mb-4">Price Details</h2>
        <div className="flex justify-between mb-2">
            <span>Price ({cart.length} items)</span>
            <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-4 text-green-600">
            <span>Discount</span>
            <span>- $0.00</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-4 mb-6">
            <span>Total Amount</span>
            <span>${total.toFixed(2)}</span>
        </div>
        
        {/* CHECKOUT BUTTON - Goes to Checkout Page */}
        <button 
            onClick={() => navigate('/checkout')} 
            className="w-full bg-orange-500 text-white py-3 font-bold rounded shadow hover:bg-orange-600 transition"
        >
            CHECKOUT
        </button>
      </div>
    </div>
  );
}