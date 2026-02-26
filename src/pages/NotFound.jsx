import { useNavigate } from 'react-router';
import { Home, ShoppingBag, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-6">
        <p className="text-gray-100 select-none" style={{ fontWeight: 900, fontSize: 'clamp(6rem, 20vw, 10rem)', lineHeight: 1 }}>
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
            <ShoppingBag size={36} className="text-indigo-500" />
          </div>
        </div>
      </div>
      <h1 className="text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '1.5rem' }}>Page Not Found</h1>
      <p className="text-gray-500 text-sm max-w-xs mb-8">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm"
          style={{ fontWeight: 500 }}
        >
          <ArrowLeft size={15} /> Go Back
        </button>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-sm"
          style={{ fontWeight: 600 }}
        >
          <Home size={15} /> Home Page
        </button>
      </div>
    </div>
  );
}
