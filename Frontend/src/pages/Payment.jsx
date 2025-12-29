import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { CreditCard, Wallet, Truck, Lock } from 'lucide-react';

export default function Payment() {
  const { cart, placeOrder } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => {
    setLoading(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
        setLoading(false);
        placeOrder(); // This clears cart and saves to orders
        navigate('/orders'); // Go to Orders page
        toast.success(`Payment Successful! Order Placed.`);
    }, 2000);
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-6">
        
        <div className="md:w-2/3 space-y-4">
          {/* Completed Steps (Visual only) */}
          <div className="bg-white p-4 rounded shadow-sm flex items-center justify-between text-gray-400">
             <div className="flex items-center gap-2"><span className="bg-gray-200 px-2 rounded">1</span> <span>Login</span></div>
             <span className="text-xs">✔ Change</span>
          </div>
          <div className="bg-white p-4 rounded shadow-sm flex items-center justify-between text-gray-400">
             <div className="flex items-center gap-2"><span className="bg-gray-200 px-2 rounded">2</span> <span>Delivery Address</span></div>
             <span className="text-xs">✔ Change</span>
          </div>
          <div className="bg-white p-4 rounded shadow-sm flex items-center justify-between text-gray-400">
             <div className="flex items-center gap-2"><span className="bg-gray-200 px-2 rounded">3</span> <span>Order Summary</span></div>
             <span className="text-xs">✔ Change</span>
          </div>

          {/* ACTIVE STEP: Payment */}
          <div className="bg-white rounded shadow-sm overflow-hidden">
             <h2 className="bg-blue-600 text-white px-4 py-3 text-sm font-bold uppercase">4. Payment Options</h2>
             
             <div className="p-4 space-y-4">
                
                {/* UPI Option */}
                <label className={`flex items-center gap-4 border p-4 rounded cursor-pointer ${method==='upi'?'bg-blue-50 border-blue-500':''}`}>
                    <input type="radio" name="payment" checked={method === 'upi'} onChange={() => setMethod('upi')} />
                    <Wallet className="text-gray-600"/>
                    <div className="flex-1">
                        <span className="font-bold block">UPI</span>
                        <span className="text-xs text-gray-500">Google Pay, PhonePe, Paytm</span>
                    </div>
                </label>

                {/* Card Option */}
                <label className={`flex items-start gap-4 border p-4 rounded cursor-pointer ${method==='card'?'bg-blue-50 border-blue-500':''}`}>
                    <input type="radio" name="payment" checked={method === 'card'} onChange={() => setMethod('card')} className="mt-1" />
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                             <CreditCard className="text-gray-600"/>
                             <span className="font-bold">Credit / Debit / ATM Card</span>
                        </div>
                        {method === 'card' && (
                            <div className="space-y-3 mt-3 animate-fade-in">
                                <input type="text" placeholder="Card Number" className="w-full border p-2 rounded text-sm outline-none" />
                                <div className="flex gap-4">
                                    <input type="text" placeholder="Valid Thru (MM/YY)" className="w-1/2 border p-2 rounded text-sm outline-none" />
                                    <input type="text" placeholder="CVV" className="w-1/2 border p-2 rounded text-sm outline-none" />
                                </div>
                            </div>
                        )}
                    </div>
                </label>

                {/* COD Option */}
                <label className={`flex items-center gap-4 border p-4 rounded cursor-pointer ${method==='cod'?'bg-blue-50 border-blue-500':''}`}>
                    <input type="radio" name="payment" checked={method === 'cod'} onChange={() => setMethod('cod')} />
                    <Truck className="text-gray-600"/>
                    <div className="flex-1">
                        <span className="font-bold block">Cash on Delivery</span>
                        <span className="text-xs text-gray-500">Pay when you receive the order</span>
                    </div>
                </label>
             </div>
             
             {/* Pay Button */}
             <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
                 <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Lock size={14} /> 100% Secure Payments
                 </div>
                 <button 
                    onClick={handlePayment}
                    disabled={loading}
                    className={`px-8 py-3 rounded shadow font-bold text-white uppercase transition ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
                 >
                    {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                 </button>
             </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="md:w-1/3">
             <div className="bg-white p-6 rounded shadow-sm">
                <h3 className="text-gray-500 font-bold uppercase border-b pb-3 mb-4">Price Details</h3>
                <div className="flex justify-between mb-2">
                    <span>Price ({cart.length} items)</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-4 border-dashed mt-4">
                    <span>Total Payable</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>
        </div>
        
      </div>
    </div>
  );
}