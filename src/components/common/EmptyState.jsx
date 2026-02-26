import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function EmptyState({
  icon: Icon = ShoppingBag,
  title = 'Nothing here yet',
  description = '',
  actionLabel = '',
  actionPath = '/',
}) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
        <Icon size={36} className="text-indigo-300" />
      </div>
      <h3 className="text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm max-w-xs mb-6">{description}</p>
      {actionLabel && (
        <button
          onClick={() => navigate(actionPath)}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
