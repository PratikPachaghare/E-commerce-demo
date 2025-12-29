import { User, Package, Settings, LogOut } from 'lucide-react';

export default function Profile() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-1/4">
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full mx-auto flex items-center justify-center text-3xl mb-3 backdrop-blur-sm">
                JD
              </div>
              <h2 className="font-bold text-lg">John Doe</h2>
              <p className="text-blue-100 text-sm">Gold Member</p>
            </div>
            <div className="p-2">
              <nav className="space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-50 text-primary font-medium rounded-lg">
                  <User size={20} /> Profile Info
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition">
                  <Package size={20} /> My Orders
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition">
                  <Settings size={20} /> Settings
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition">
                  <LogOut size={20} /> Sign Out
                </button>
              </nav>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="md:w-3/4 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">First Name</label>
                <input type="text" defaultValue="John" className="w-full border p-3 rounded-lg bg-gray-50" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Last Name</label>
                <input type="text" defaultValue="Doe" className="w-full border p-3 rounded-lg bg-gray-50" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                <input type="email" defaultValue="john.doe@example.com" className="w-full border p-3 rounded-lg bg-gray-50" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number</label>
                <input type="text" defaultValue="+1 234 567 890" className="w-full border p-3 rounded-lg bg-gray-50" readOnly />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-4">Saved Addresses</h2>
            <div className="border border-blue-200 bg-blue-50 p-4 rounded-lg flex justify-between items-center">
                <div>
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Default</span>
                    <p className="font-semibold mt-2">Home</p>
                    <p className="text-sm text-gray-600">123 Innovation Drive, Tech City, CA 90210</p>
                </div>
                <button className="text-primary text-sm font-medium hover:underline">Edit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}