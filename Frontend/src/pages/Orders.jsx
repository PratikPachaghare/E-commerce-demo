import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Search, Filter, Package, Truck, CheckCircle, XCircle, ChevronRight, Trash2, RotateCcw, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast'; // Import Toast for feedback

export default function Orders() {
  const { orders, cancelOrder } = useCart(); // Import cancelOrder function
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // --- HANDLER FOR CANCELLATION ---
  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
    if (confirmCancel) {
        cancelOrder(orderId);
        toast.error("Order has been Cancelled");
    }
  };

  // --- FILTER LOGIC ---
  const filteredOrders = orders.filter((order) => {
    if (!order) return false;
    const term = searchQuery.toLowerCase();
    const idString = order.id ? String(order.id) : '';
    const idMatch = idString.includes(term);
    const statusString = (order.status || 'processing').toLowerCase();
    const statusMatch = statusString.includes(term);
    const currentStatus = order.status || 'Processing';
    const filterMatch = selectedStatus === 'All' || currentStatus === selectedStatus;
    return (idMatch || statusMatch) && filterMatch;
  });

  const getProgressWidth = (status) => {
    switch (status) {
        case 'Processing': return '5%';
        case 'Shipped': return '40%';
        case 'Out for Delivery': return '70%';
        case 'Delivered': return '100%';
        case 'Cancelled': return '0%'; 
        default: return '0%';
    }
  };

  const getStatusColor = (status) => {
    const safeStatus = status || 'Processing';
    switch(safeStatus) {
      case 'Delivered': return 'text-green-600 bg-green-50 border-green-200';
      case 'Processing': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Cancelled': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-amber-600 bg-amber-50 border-amber-200';
    }
  };

  const clearBadData = () => {
    localStorage.removeItem('orders');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 font-sans">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row gap-8">
        
        {/* SIDEBAR */}
        <div className="w-full md:w-1/4 h-fit hidden md:block sticky top-24">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                <Filter size={18} /> Filters
              </h2>
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-xs text-gray-400 mb-4 uppercase tracking-wider">Order Status</h3>
              <div className="space-y-3">
                {['All', 'Processing', 'Delivered', 'Cancelled'].map((status) => (
                  <div key={status} className="flex items-center gap-3 group cursor-pointer" onClick={() => setSelectedStatus(status)}>
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition ${selectedStatus === status ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 bg-white'}`}>
                      {selectedStatus === status && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span className={`text-sm transition ${selectedStatus === status ? 'text-gray-800 font-medium' : 'text-gray-500 group-hover:text-gray-700'}`}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-4 border-t border-gray-100">
                <button onClick={clearBadData} className="flex items-center gap-2 text-xs text-red-500 hover:text-red-700 font-bold">
                    <Trash2 size={12} /> Clear History
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN LIST */}
        <div className="w-full md:w-3/4 space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-2">
                <h1 className="text-2xl font-bold text-gray-800">My Orders ({orders.length})</h1>
                <div className="relative w-full sm:w-auto min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Search orders..." className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
            </div>

            {filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                    <div key={order.id || index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition duration-300">
                        
                        {/* Header */}
                        <div className="bg-gray-50/50 p-4 md:p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between md:items-center gap-4">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                                        {order.status || 'Processing'}
                                    </span>
                                    <span className="text-sm text-gray-500">Order #{order.id}</span>
                                </div>
                                <p className="text-xs text-gray-400">Placed on {order.date}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500">Total Amount</p>
                                <p className="font-bold text-gray-900">${(order.total || 0).toFixed(2)}</p>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="p-4 md:p-6 space-y-6">
                            {(order.items || []).map((item, idx) => (
                                <div key={idx} className="flex gap-4 md:gap-6">
                                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden border border-gray-200">
                                        <img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h4>
                                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">Qty: {item.quantity}</span>
                                            <p className="font-medium text-gray-900">${item.price}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Progress Bar (Hidden if Cancelled) */}
                        {order.status !== 'Cancelled' && (
                            <div className="px-6 pb-6">
                                <div className="relative mt-2">
                                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">
                                        <span className={order.status !== 'Cancelled' ? 'text-indigo-600' : ''}>Ordered</span>
                                        <span>Shipped</span>
                                        <span>Out for Delivery</span>
                                        <span>Delivered</span>
                                    </div>
                                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                        <div style={{ width: getProgressWidth(order.status || 'Processing') }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-1000 ease-out"></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ACTIONS FOOTER */}
                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex flex-wrap gap-3 justify-end">
                            {order.status === 'Delivered' ? (
                                <>
                                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-white hover:text-indigo-600 transition">
                                        <RotateCcw size={16} /> Return Order
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm">
                                        <FileText size={16} /> Invoice
                                    </button>
                                </>
                            ) : order.status === 'Cancelled' ? (
                                <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 rounded-lg text-sm font-medium cursor-not-allowed">
                                    <XCircle size={16} /> Cancelled
                                </button>
                            ) : (
                                <>
                                    {/* HERE IS THE CANCEL BUTTON */}
                                    <button 
                                        onClick={() => handleCancelOrder(order.id)}
                                        className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition"
                                    >
                                        <XCircle size={16} /> Cancel Order
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm">
                                        <Truck size={16} /> Track Package
                                    </button>
                                </>
                            )}
                        </div>

                    </div>
                ))
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                        <Package size={40} className="text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">No orders found</h3>
                    <Link to="/" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition mt-4 inline-block">
                        Start Shopping
                    </Link>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}