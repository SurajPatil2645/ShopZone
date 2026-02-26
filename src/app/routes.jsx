import { createBrowserRouter } from 'react-router';
import { lazy, Suspense } from 'react';
import Layout from './Layout';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Home = lazy(() => import('../pages/Home'));
const ProductsPage = lazy(() => import('../pages/ProductsPage'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const CartPage = lazy(() => import('../pages/CartPage'));
const CheckoutPage = lazy(() => import('../pages/CheckoutPage'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const SearchPage = lazy(() => import('../pages/SearchPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const WishlistPage = lazy(() => import('../pages/WishlistPage'));
const NotFound = lazy(() => import('../pages/NotFound'));

function Lazy({ component: Component }) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        element: <Lazy component={Home} />,
      },
      {
        path: 'products',
        element: <Lazy component={ProductsPage} />,
      },
      {
        path: 'products/:id',
        element: <Lazy component={ProductDetail} />,
      },
      {
        path: 'cart',
        element: <Lazy component={CartPage} />,
      },
      {
        path: 'checkout',
        element: <Lazy component={CheckoutPage} />,
      },
      {
        path: 'login',
        element: <Lazy component={LoginPage} />,
      },
      {
        path: 'search',
        element: <Lazy component={SearchPage} />,
      },
      {
        path: 'profile',
        element: <Lazy component={ProfilePage} />,
      },
      {
        path: 'wishlist',
        element: <Lazy component={WishlistPage} />,
      },
      {
        path: '*',
        element: <Lazy component={NotFound} />,
      },
    ],
  },
]);
