import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-bold text-gray-200">404</h1>
      <p className="text-2xl font-bold text-gray-800 -mt-10 mb-4">Page Not Found</p>
      <p className="text-gray-500 mb-8 max-w-md">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
      <Link to="/" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition flex items-center gap-2">
        <Home size={20} /> Back to Home
      </Link>
    </div>
  );
}