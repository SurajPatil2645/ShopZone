import { useState, useEffect, Suspense, lazy } from 'react';
import { useNavigate, Link } from 'react-router';
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  Shield,
  RefreshCw,
  Star,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { fetchAllProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1758272423131-1cc69e29357a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvbmxpbmUlMjBzaG9wcGluZyUyMGxpZmVzdHlsZSUyMGVjb21tZXJjZXxlbnwxfHx8fDE3NzE5MjMzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080';
const FASHION_IMAGE = 'https://images.unsplash.com/photo-1770226415002-dbbd40327ec7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yfGVufDF8fHx8MTc3MTg0MjY0OXww&ixlib=rb-4.1.0&q=80&w=1080';
const ELECTRONICS_IMAGE = 'https://images.unsplash.com/photo-1761877945239-4d15febdeddb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHMlMjB0ZWNobm9sb2d5JTIwcHJvZHVjdHN8ZW58MXx8fHwxNzcxOTIzMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080';
const JEWELRY_IMAGE = 'https://images.unsplash.com/photo-1769078595478-5f756986b818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwZ29sZCUyMGRpYW1vbmQlMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NzE5MjMzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080';

const CATEGORIES = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: ELECTRONICS_IMAGE,
    bg: 'from-cyan-500 via-blue-500 to-indigo-600',
    description: 'Latest gadgets & tech',
  },
  {
    id: "men's clothing",
    name: "Men's Fashion",
    image: FASHION_IMAGE,
    bg: 'from-emerald-400 via-teal-500 to-cyan-600',
    description: 'Trendy styles for men',
  },
  {
    id: "women's clothing",
    name: "Women's Fashion",
    image: FASHION_IMAGE,
    bg: 'from-pink-500 via-rose-500 to-purple-600',
    description: 'Elegant women styles',
  },
  {
    id: 'jewelery',
    name: 'Jewelry',
    image: JEWELRY_IMAGE,
    bg: 'from-amber-400 via-orange-500 to-red-600',
    description: 'Timeless accessories',
  },
];

const FEATURES = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹500', color: 'text-cyan-600', bg: 'bg-cyan-50' },
  { icon: Shield, title: 'Secure Payment', desc: '100% safe & secure', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy', color: 'text-purple-600', bg: 'bg-purple-50' },
  { icon: Star, title: 'Top Quality', desc: 'Curated products', color: 'text-orange-600', bg: 'bg-orange-50' },
];

export default function Home() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllProducts()
      .then((data) => {
        // Pick top-rated and spread across categories
        const sorted = [...data].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        setFeaturedProducts(sorted.slice(0, 8));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 min-h-[580px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-indigo-900/70 to-cyan-900/60" />
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-40 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full mb-6 border border-white/20 backdrop-blur-sm">
              <Zap size={12} className="text-amber-400" />
              <span className="text-white/80 text-xs" style={{ fontWeight: 500 }}>New arrivals every week</span>
            </div>
            <h1
              className="text-white mb-4"
              style={{ fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15 }}
            >
              Shop the Latest
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
                Trends & Deals
              </span>
            </h1>
            <p className="text-white/70 mb-8 max-w-md" style={{ lineHeight: 1.7 }}>
              Discover thousands of products from electronics to fashion. Free shipping on orders over $50!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/products')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-pink-500/40 hover:scale-105 transition-all transform font-semibold"
                style={{ fontWeight: 700 }}
              >
                <ShoppingBag size={20} /> Shop Now
              </button>
              <button
                onClick={() => navigate('/products?category=electronics')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white border-2 border-white rounded-xl hover:bg-white/30 hover:shadow-lg transition-all backdrop-blur-sm font-semibold"
                style={{ fontWeight: 600 }}
              >
                Explore Electronics <ArrowRight size={16} />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[
                { value: '10K+', label: 'Products' },
                { value: '50K+', label: 'Customers' },
                { value: '4.8★', label: 'Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-white" style={{ fontWeight: 800, fontSize: '1.4rem' }}>{stat.value}</p>
                  <p className="text-white/50 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Floating product cards decoration */}
          <div className="hidden lg:flex justify-center items-center relative h-96">
            <div className="absolute w-48 h-56 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 top-0 right-12 flex flex-col items-center justify-center p-4 transform rotate-3 hover:rotate-0 transition-transform">
              <div className="w-24 h-24 bg-white/20 rounded-xl mb-3 flex items-center justify-center">
                <ShoppingBag size={40} className="text-white/60" />
              </div>
              <div className="text-center">
                <p className="text-white/90 text-xs" style={{ fontWeight: 600 }}>Premium Quality</p>
                <p className="text-indigo-300 text-xs">From $9.99</p>
              </div>
            </div>
            <div className="absolute w-44 h-52 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 bottom-0 right-32 flex flex-col items-center justify-center p-4 transform -rotate-3 hover:rotate-0 transition-transform">
              <div className="flex mb-2">
                {[1,2,3,4,5].map((s) => <Star key={s} size={12} className="text-amber-400" fill="currentColor" />)}
              </div>
              <p className="text-white/90 text-xs text-center" style={{ fontWeight: 600 }}>Top Rated Products</p>
              <p className="text-white/50 text-xs">50K+ reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-center gap-3 p-3">
                  <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon size={18} className={f.color} />
                  </div>
                  <div>
                    <p className="text-gray-800 text-sm" style={{ fontWeight: 600 }}>{f.title}</p>
                    <p className="text-gray-400 text-xs">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-gray-900" style={{ fontWeight: 700, fontSize: '1.5rem' }}>Shop by Category</h2>
            <p className="text-gray-400 text-sm mt-0.5">Find exactly what you're looking for</p>
          </div>
          <Link to="/products" className="flex items-center gap-1 text-indigo-600 text-sm hover:text-indigo-700 transition-colors" style={{ fontWeight: 600 }}>
            View All <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.id)}`)}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] text-left hover:-translate-y-1 transition-transform duration-300"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.bg} opacity-75`} />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <p className="text-white" style={{ fontWeight: 700, fontSize: '1rem' }}>{cat.name}</p>
                <p className="text-white/70 text-xs mt-0.5">{cat.description}</p>
                <div className="flex items-center gap-1 mt-2 text-white/80 text-xs" style={{ fontWeight: 500 }}>
                  Shop Now <ArrowRight size={12} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-gray-900" style={{ fontWeight: 700, fontSize: '1.5rem' }}>Top Rated Products</h2>
              <p className="text-gray-400 text-sm mt-0.5">Loved by thousands of customers</p>
            </div>
            <Link
              to="/products"
              className="flex items-center gap-1 text-indigo-600 text-sm hover:text-indigo-700 transition-colors"
              style={{ fontWeight: 600 }}
            >
              View All <ChevronRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center">
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 text-white text-xs rounded-full mb-4" style={{ fontWeight: 600 }}>
              <Zap size={12} /> Limited Time Offer
            </span>
            <h2 className="text-white mb-2" style={{ fontWeight: 800, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
              Free Shipping on Orders $50+
            </h2>
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              Shop now and enjoy free delivery straight to your door. No code needed!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-indigo-700 rounded-xl hover:bg-indigo-50 transition-colors"
              style={{ fontWeight: 700 }}
            >
              Shop Now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <Zap size={14} className="text-white" />
                </div>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>ShopZone</span>
              </div>
              <p className="text-gray-400 text-sm" style={{ lineHeight: 1.7 }}>
                Your one-stop shop for quality products at the best prices.
              </p>
            </div>
            {[
              { title: 'Shop', links: ['All Products', 'Electronics', 'Clothing', 'Jewelry'] },
              { title: 'Help', links: ['FAQ', 'Shipping', 'Returns', 'Contact'] },
              { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Privacy'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white mb-3" style={{ fontWeight: 600 }}>{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-gray-500 text-sm">© 2026 ShopZone. All rights reserved.</p>
            <p className="text-gray-500 text-sm">Built with React & FakeStoreAPI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
