import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    pincode: '',
    city: '',
    fullAddress: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form if needed
    navigate('/payment'); // Go to Payment Page
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-6">
        
        {/* LEFT: Address Form */}
        <div className="md:w-2/3 space-y-4">
          <div className="bg-white p-6 rounded shadow-sm">
            <h2 className="bg-blue-600 text-white px-4 py-2 text-sm font-bold uppercase mb-4 inline-block">1. Delivery Address</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                    required type="text" placeholder="Full Name" className="border p-2 rounded outline-none focus:border-blue-500"
                    onChange={e => setAddress({...address, name: e.target.value})}
                />
                <input 
                    required type="tel" placeholder="Phone Number" className="border p-2 rounded outline-none focus:border-blue-500"
                    onChange={e => setAddress({...address, phone: e.target.value})}
                />
                <input 
                    required type="text" placeholder="Pincode" className="border p-2 rounded outline-none focus:border-blue-500"
                    onChange={e => setAddress({...address, pincode: e.target.value})}
                />
                <input 
                    required type="text" placeholder="City / State" className="border p-2 rounded outline-none focus:border-blue-500"
                    onChange={e => setAddress({...address, city: e.target.value})}
                />
                <textarea 
                    required placeholder="Full Address (House No, Street, Area)" className="border p-2 rounded outline-none focus:border-blue-500 md:col-span-2 h-24"
                    onChange={e => setAddress({...address, fullAddress: e.target.value})}
                ></textarea>

                <button type="submit" className="md:col-span-2 bg-orange-500 text-white py-3 font-bold rounded shadow hover:bg-orange-600 uppercase mt-2">
                    Save and Deliver Here
                </button>
            </form>
          </div>

          <div className="bg-white p-4 rounded shadow-sm opacity-50">
             <h2 className="text-gray-500 font-bold uppercase">2. Order Summary</h2>
          </div>
          <div className="bg-white p-4 rounded shadow-sm opacity-50">
             <h2 className="text-gray-500 font-bold uppercase">3. Payment Options</h2>
          </div>
        </div>

        {/* RIGHT: Price Details */}
        <div className="md:w-1/3">
            <div className="bg-white p-6 rounded shadow-sm sticky top-24">
                <h3 className="text-gray-500 font-bold uppercase border-b pb-3 mb-4">Price Details</h3>
                <div className="flex justify-between mb-2">
                    <span>Price ({cart.length} items)</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2 text-green-600">
                    <span>Delivery Charges</span>
                    <span>FREE</span>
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