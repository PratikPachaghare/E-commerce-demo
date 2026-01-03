import { User, Package, Settings, LogOut, MapPin, Edit2, Camera } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile'); // State to control active view

  // --- CONTENT COMPONENTS ---
  const renderContent = () => {
    switch(activeTab) {
      case 'profile':
        return (
          <div className="space-y-6 animate-fadeIn">
             {/* Personal Info Card */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold text-stone-800">Personal Information</h2>
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-bold flex items-center gap-1">
                        <Edit2 size={14}/> Edit
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 group-focus-within:text-indigo-600">First Name</label>
                        <input type="text" defaultValue="John" className="w-full border-b border-stone-200 py-2 text-stone-800 focus:outline-none focus:border-indigo-600 bg-transparent transition" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 group-focus-within:text-indigo-600">Last Name</label>
                        <input type="text" defaultValue="Doe" className="w-full border-b border-stone-200 py-2 text-stone-800 focus:outline-none focus:border-indigo-600 bg-transparent transition" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 group-focus-within:text-indigo-600">Email Address</label>
                        <input type="email" defaultValue="john.doe@example.com" className="w-full border-b border-stone-200 py-2 text-stone-800 focus:outline-none focus:border-indigo-600 bg-transparent transition" />
                    </div>
                    <div className="group">
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 group-focus-within:text-indigo-600">Phone Number</label>
                        <input type="text" defaultValue="+1 234 567 890" className="w-full border-b border-stone-200 py-2 text-stone-800 focus:outline-none focus:border-indigo-600 bg-transparent transition" />
                    </div>
                </div>
             </div>

             {/* Addresses Card */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif font-bold text-stone-800">Saved Addresses</h2>
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-bold">+ Add New</button>
                </div>
                <div className="border border-indigo-100 bg-indigo-50/50 p-5 rounded-xl flex justify-between items-start hover:shadow-md transition">
                    <div className="flex gap-4">
                        <div className="mt-1 bg-white p-2 rounded-full text-indigo-600 shadow-sm"><MapPin size={18}/></div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-stone-800">Home</span>
                                <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Default</span>
                            </div>
                            <p className="text-sm text-stone-500 leading-relaxed">123 Innovation Drive,<br/>Tech City, CA 90210</p>
                        </div>
                    </div>
                    <button className="text-stone-400 hover:text-indigo-600 transition"><Edit2 size={16}/></button>
                </div>
             </div>
          </div>
        );
      case 'orders':
        navigate('/orders'); // Redirect to existing orders page
        return null;
      case 'settings':
        return (
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-stone-100 text-center animate-fadeIn">
                <Settings size={48} className="mx-auto text-stone-300 mb-4"/>
                <h3 className="text-lg font-bold text-stone-600">Settings</h3>
                <p className="text-stone-400">Account settings preferences coming soon.</p>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans py-12">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* --- SIDEBAR --- */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg shadow-stone-200/50 border border-white overflow-hidden sticky top-24">
              
              {/* Profile Header */}
              <div className="relative h-32 bg-stone-800">
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 group cursor-pointer">
                      <div className="w-20 h-20 bg-white p-1 rounded-full shadow-md">
                          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" alt="User" className="w-full h-full rounded-full object-cover" />
                      </div>
                      <div className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition transform scale-75 group-hover:scale-100">
                          <Camera size={12} />
                      </div>
                  </div>
              </div>
              
              <div className="pt-12 pb-6 text-center px-4">
                <h2 className="font-serif font-bold text-xl text-stone-800">John Doe</h2>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mt-1">Gold Member</p>
              </div>

              {/* Navigation Menu */}
              <div className="p-4 border-t border-stone-100">
                <nav className="space-y-1">
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                    ${activeTab === 'profile' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'}`}
                  >
                    <User size={18} /> Profile Info
                  </button>
                  
                  <button 
                    onClick={() => setActiveTab('orders')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                    ${activeTab === 'orders' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'}`}
                  >
                    <Package size={18} /> My Orders
                  </button>
                  
                  <button 
                    onClick={() => setActiveTab('settings')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                    ${activeTab === 'settings' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'}`}
                  >
                    <Settings size={18} /> Settings
                  </button>
                  
                  <div className="pt-4 mt-2 border-t border-stone-100">
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition text-sm font-medium">
                        <LogOut size={18} /> Sign Out
                      </button>
                  </div>
                </nav>
              </div>
            </div>
          </div>

          {/* --- CONTENT AREA --- */}
          <div className="md:w-3/4">
             {renderContent()}
          </div>

        </div>
      </div>
    </div>
  );
}