import { RouterProvider } from 'react-router';
import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';
import { OrdersProvider } from '../contexts/OrdersContext';
import { WishlistProvider } from '../contexts/WishlistContext';
import { CouponProvider } from '../contexts/CouponContext';
import { ReviewsProvider } from '../contexts/ReviewsContext';
import { router } from './routes';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrdersProvider>
          <WishlistProvider>
            <CouponProvider>
              <ReviewsProvider>
                <RouterProvider router={router} />
              </ReviewsProvider>
            </CouponProvider>
          </WishlistProvider>
        </OrdersProvider>
      </CartProvider>
    </AuthProvider>
  );
}
