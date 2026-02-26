import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, count = 0, size = 'sm', showCount = true }) {
  const sizes = { sm: 12, md: 16, lg: 20 };
  const starSize = sizes[size] || 12;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating);
          const partial = !filled && star <= Math.ceil(rating) && rating % 1 > 0;
          return (
            <span key={star} className="relative inline-block" style={{ width: starSize, height: starSize }}>
              <Star
                size={starSize}
                className="text-gray-200"
                fill="currentColor"
              />
              {(filled || partial) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? '100%' : `${(rating % 1) * 100}%` }}
                >
                  <Star size={starSize} className="text-amber-400" fill="currentColor" />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showCount && (
        <span className="text-gray-500 text-xs">
          {rating.toFixed(1)} {count > 0 && `(${count})`}
        </span>
      )}
    </div>
  );
}
