import { createContext, useContext, useState, useCallback } from 'react';

const ReviewsContext = createContext();

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error('useReviews must be used within ReviewsProvider');
  }
  return context;
}

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState({});

  const addReview = useCallback((productId, review) => {
    setReviews(prev => ({
      ...prev,
      [productId]: [
        ...(prev[productId] || []),
        {
          id: Math.random().toString(36).substr(2, 9),
          ...review,
          date: new Date().toLocaleDateString(),
        }
      ]
    }));
  }, []);

  const getProductReviews = useCallback((productId) => {
    return reviews[productId] || [];
  }, [reviews]);

  const getAverageRating = useCallback((productId) => {
    const productReviews = reviews[productId];
    if (!productReviews || productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  }, [reviews]);

  const getReviewStats = useCallback((productId) => {
    const productReviews = reviews[productId] || [];
    const stats = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    
    productReviews.forEach(review => {
      stats[review.rating]++;
    });

    return stats;
  }, [reviews]);

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        addReview,
        getProductReviews,
        getAverageRating,
        getReviewStats,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}
