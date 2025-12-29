import { useState } from 'react';
import { useCart } from '../context/CartContext'; // Import Context
import { Search, Filter, Star, XCircle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Orders() {
  const { orders } = useCart(); // <--- USE REAL ORDERS FROM CONTEXT
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  
  // Filter logic
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.name.toLowerCase().includes(searchQuery.toLowerCase()) || order.orderId.includes(searchQuery);
    const matchesStatus = selectedStatus === 'All' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch(status) {
        case 'Delivered': return 'text-green-600';
        case 'Ordered': return 'text-blue-600'; // Added 'Ordered' color
        case 'Cancelled': return 'text-red-600';
        default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
        case 'Delivered': return <div className="bg-green-500 w-3 h-3 rounded-full"></div>;
        case 'Ordered': return <div className="bg-blue-500 w-3 h-3 rounded-full"></div>;
        case 'Cancelled': return <div className="bg-red-500 w-3 h-3 rounded-full"></div>;
        default: return <div className="bg-gray-500 w-3 h-3 rounded-full"></div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-6">
        
        {/* SIDEBAR FILTERS */}
        <div className="w-full md:w-1/4 h-fit hidden md:block">
          <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-lg text-gray-800">Filters</h2>
            </div>
            <div className="p-4">
                <h3 className="font-medium text-sm text-gray-600 mb-3 uppercase tracking-wide">Order Status</h3>
                <div className="space-y-3">
                    {['All', 'Ordered', 'Delivered', 'Cancelled'].map((status) => (
                        <div key={status} className="flex items-center gap-3">
                            <input 
                                type="checkbox" 
                                checked={selectedStatus === status}
                                onChange={() => setSelectedStatus(status)}
                                className="w-4 h-4 cursor-pointer" 
                            />
                            <label onClick={() => setSelectedStatus(status)} className="text-sm text-gray-700 cursor-pointer">{status}</label>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>

        {/* MAIN ORDER LIST */}
        <div className="w-full md:w-3/4 space-y-4">
            
            {/* Search Bar */}
            <div className="bg-white p-3 rounded-md shadow-sm flex items-center gap-3 border border-gray-200">
                <Search className="text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search your orders here..." 
                    className="flex-grow outline-none text-sm text-gray-700"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="bg-primary text-white px-6 py-2 rounded-sm text-sm font-bold flex items-center gap-2">
                    <Filter size={16} /> Search
                </button>
            </div>

            {/* Order Cards */}
            {filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                    <div key={`${order.orderId}-${index}`} className="bg-white rounded-md shadow-sm border border-gray-200 p-4 md:p-6 hover:shadow-md transition duration-200 cursor-pointer">
                        <div className="flex flex-col md:flex-row gap-6">
                            
                            {/* Image & Title */}
                            <div className="flex gap-6 md:w-1/2">
                                <div className="w-20 h-20 flex-shrink-0">
                                    <img src={order.image} alt={order.name} className="w-full h-full object-contain" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-gray-800 hover:text-primary transition">{order.name}</h3>
                                    <p className="text-xs text-gray-500 mt-1">Qty: {order.quantity}</p>
                                    <p className="text-xs text-gray-400 mt-1">Order ID: {order.orderId}</p>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="md:w-1/6">
                                <span className="font-bold text-gray-900">${(order.price * order.quantity).toFixed(2)}</span>
                            </div>

                            {/* Status & Delivery Info */}
                            <div className="md:w-1/3 flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    {getStatusIcon(order.status)}
                                    <span className={`font-semibold text-sm ${getStatusColor(order.status)}`}>
                                        {order.status} on {order.date}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500">
                                    Expected Delivery by {order.deliveryDate}
                                </p>
                            </div>
                        </div>

                        {/* Order Timeline (Simple) */}
                        {order.status === 'Ordered' && (
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="relative flex items-center justify-between">
                                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0"></div>
                                    <div className="absolute top-1/2 left-0 h-1 bg-green-500 -z-0 w-[20%]"></div>

                                    {order.timeline.map((step, idx) => (
                                        <div key={idx} className="flex flex-col items-center bg-white px-2 z-10">
                                            <div className={`w-3 h-3 rounded-full mb-1 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <span className={`text-[10px] font-bold ${step.completed ? 'text-gray-800' : 'text-gray-400'}`}>{step.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* Footer Actions */}
                        <div className="mt-4 flex gap-4 text-sm font-medium text-gray-500">
                           <button className="flex items-center gap-1 hover:text-red-500 transition"><XCircle size={14}/> Cancel Order</button>
                           <button className="flex items-center gap-1 hover:text-primary transition">Need Help?</button>
                        </div>

                    </div>
                ))
            ) : (
                <div className="bg-white p-10 rounded-md shadow-sm text-center">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-2130356-1800917.png" alt="No Orders" className="w-48 mx-auto mb-4 opacity-50"/>
                    <h3 className="text-xl font-bold text-gray-800">No orders yet</h3>
                    <p className="text-gray-500 mb-6">Go shop and add items to your cart!</p>
                    <Link to="/" className="bg-primary text-white px-6 py-2 rounded shadow hover:bg-blue-700">Start Shopping</Link>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}