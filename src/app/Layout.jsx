import { Outlet, useLocation } from 'react-router';
import { Toaster } from 'sonner';
import Navbar from '../components/Navbar';
import Cart from '../components/Cart';

export default function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-white">
      {!isLoginPage && <Navbar />}
      <main>
        <Outlet />
      </main>
      <Cart />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            fontFamily: 'inherit',
          },
        }}
      />
    </div>
  );
}
