import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'; 
import { CreditCard, Wallet, Truck, ShieldCheck, ChevronRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Payment() {
  const { cart, placeOrder } = useCart();
  const navigate = useNavigate();
  
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // NEW: To track success state
  
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10; 
  const total = subtotal + shipping;

  const handleCardInput = (e) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    // 1. Validation Logic
    if (method === 'card') {
        if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
            toast.error("Please fill in all card details.");
            return;
        }
        if (cardDetails.number.length < 16) {
             toast.error("Invalid Card Number");
             return;
        }
    }

    // 2. Start Loading
    setLoading(true);
    
    // Simulate API Payment Delay (2 seconds)
    setTimeout(() => {
        setLoading(false);
        setIsSuccess(true); // 3. Show Success State on Screen
        
        // Prepare Order Data
        const orderDetails = {
            total: total,
            shipping: shipping,
            paymentMethod: method,
            date: new Date().toLocaleDateString()
        };

        placeOrder(orderDetails); 
        toast.success(`Payment Successful!`);
        
        // 4. WAIT 1.5 seconds before navigating so user sees the success message
        setTimeout(() => {
            navigate('/orders'); 
        }, 1500);

    }, 2000);
  };

  if (cart.length === 0) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
            <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>
            <button onClick={() => navigate('/')} className="mt-4 text-indigo-600 underline">Go Shopping</button>
        </div>
      );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8 font-sans">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row gap-8">
        
        {/* LEFT COLUMN */}
        <div className="w-full md:w-2/3 space-y-4">
          
          {/* Step 1 & 2 Visuals */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between opacity-60">
             <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-green-100 text-green-700 rounded-md flex items-center justify-center font-bold text-sm">✓</div>
                 <div className="flex flex-col"><span className="font-semibold text-gray-700 text-sm">Login</span></div>
             </div>
             <CheckCircle size={18} className="text-green-600" />
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between opacity-60">
             <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-green-100 text-green-700 rounded-md flex items-center justify-center font-bold text-sm">✓</div>
                 <div className="flex flex-col"><span className="font-semibold text-gray-700 text-sm">Delivery Address</span></div>
             </div>
             <CheckCircle size={18} className="text-green-600" />
          </div>

          {/* Step 3: Payment Section */}
          <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden relative">
             <div className="bg-indigo-600 text-white px-6 py-4 flex items-center gap-3">
                <div className="w-6 h-6 bg-white text-indigo-600 rounded flex items-center justify-center font-bold text-xs">3</div>
                <h2 className="font-bold text-lg">Payment Options</h2>
             </div>
             
             <div className="p-6 space-y-4">
                {/* Payment Options (UPI, Card, COD) */}
                
                {/* UPI */}
                <label className={`relative flex items-center gap-4 border-2 p-4 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${method==='upi'?'border-indigo-600 bg-indigo-50/30':'border-gray-200'}`}>
                    <input type="radio" name="payment" className="accent-indigo-600 w-5 h-5" checked={method === 'upi'} onChange={() => setMethod('upi')} disabled={loading || isSuccess}/>
                    <div className="p-2 bg-white rounded shadow-sm text-indigo-600"><Wallet size={24}/></div>
                    <div className="flex-1"><span className="font-bold text-gray-800 block">UPI</span></div>
                </label>

                {/* Card */}
                <label className={`relative flex items-start gap-4 border-2 p-4 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${method==='card'?'border-indigo-600 bg-indigo-50/30':'border-gray-200'}`}>
                    <input type="radio" name="payment" className="accent-indigo-600 w-5 h-5 mt-1" checked={method === 'card'} onChange={() => setMethod('card')} disabled={loading || isSuccess}/>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                             <div className="p-2 bg-white rounded shadow-sm text-indigo-600"><CreditCard size={24}/></div>
                             <span className="font-bold text-gray-800">Credit / Debit / ATM Card</span>
                        </div>
                        {method === 'card' && (
                            <div className="mt-4 p-4 bg-white rounded border border-gray-200 space-y-3 animate-fadeIn cursor-default" onClick={(e) => e.preventDefault()}>
                                <input name="number" value={cardDetails.number} onChange={handleCardInput} type="text" maxLength="16" placeholder="Card Number (16 digits)" className="w-full border p-2.5 rounded-md text-sm" disabled={loading || isSuccess}/>
                                <div className="flex gap-4">
                                    <input name="expiry" value={cardDetails.expiry} onChange={handleCardInput} type="text" maxLength="5" placeholder="MM/YY" className="w-1/2 border p-2.5 rounded-md text-sm" disabled={loading || isSuccess}/>
                                    <input name="cvv" value={cardDetails.cvv} onChange={handleCardInput} type="password" maxLength="3" placeholder="CVV" className="w-1/2 border p-2.5 rounded-md text-sm" disabled={loading || isSuccess}/>
                                </div>
                            </div>
                        )}
                    </div>
                </label>

                {/* COD */}
                <label className={`relative flex items-center gap-4 border-2 p-4 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${method==='cod'?'border-indigo-600 bg-indigo-50/30':'border-gray-200'}`}>
                    <input type="radio" name="payment" className="accent-indigo-600 w-5 h-5" checked={method === 'cod'} onChange={() => setMethod('cod')} disabled={loading || isSuccess}/>
                    <div className="p-2 bg-white rounded shadow-sm text-indigo-600"><Truck size={24}/></div>
                    <div className="flex-1"><span className="font-bold text-gray-800 block">Cash on Delivery</span></div>
                </label>
             </div>
             
             {/* Pay Button Area */}
             <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                 <div className="flex items-center gap-2 text-gray-500 text-xs font-medium">
                    <ShieldCheck size={16} className="text-green-600" /> 100% Secure & SSL Encrypted
                 </div>
                 
                 <button 
                    onClick={() => handlePayment()}
                    disabled={loading || isSuccess}
                    className={`w-full sm:w-auto px-8 py-3 rounded-lg shadow-lg font-bold text-white tracking-wide transition-all transform flex items-center justify-center gap-2
                    ${isSuccess 
                        ? 'bg-green-600 shadow-green-200 scale-100 cursor-default' 
                        : loading 
                            ? 'bg-indigo-400 cursor-not-allowed' 
                            : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200 hover:-translate-y-0.5 active:scale-95'
                    }`}
                 >
                    {loading ? (
                        <> <Loader2 className="animate-spin" size={20}/> Processing... </>
                    ) : isSuccess ? (
                        <> <CheckCircle size={20}/> Payment Successful! </>
                    ) : (
                        <> Pay ${total.toFixed(2)} <ChevronRight size={18}/> </>
                    )}
                 </button>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="w-full md:w-1/3 space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
                <h3 className="text-gray-800 font-bold text-lg mb-4 flex items-center gap-2">Order Summary</h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex justify-between"><span>Items Total</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Delivery Fee</span><span className="text-green-600">{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                    <span className="font-bold text-lg text-gray-800">Total Payable</span>
                    <span className="font-bold text-xl text-indigo-600">${total.toFixed(2)}</span>
                </div>
            </div>
        </div>
        
      </div>
    </div>
  );
}