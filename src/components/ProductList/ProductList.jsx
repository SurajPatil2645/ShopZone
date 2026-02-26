import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal, ChevronDown, Search, X, Menu } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { CATEGORIES } from '../../data/indianProducts';
import { formatPrice } from '../../utils/currency';
import ProductCard from '../ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';
import EmptyState from '../common/EmptyState';
import FilterSidebar from '../FilterSidebar/FilterSidebar';

export default function ProductList() {
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') || '';
  const urlCategory = searchParams.get('category') || 'all';

  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    loading,
    error,
  } = useProducts(urlCategory);

  const [filters, setFilters] = useState({
    category: urlCategory && urlCategory !== 'all' ? [urlCategory] : [],
    priceRange: [],
    rating: [],
    availability: null,
    discount: [],
  });

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    if (urlSearch) setSearchQuery(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    if (urlCategory && urlCategory !== 'all' && selectedCategory !== urlCategory) {
      setSelectedCategory(urlCategory);
      setFilters(prev => ({ ...prev, category: [urlCategory] }));
    }
  }, [urlCategory]);

  const categoryLabels = {
    all: 'All Products',
    electronics: 'Electronics',
    fashion: 'Fashion',
    'home-kitchen': 'Home & Kitchen',
    books: 'Books',
    sports: 'Sports & Outdoors',
    toys: 'Toys & Games',
    beauty: 'Beauty & Personal Care',
    groceries: 'Groceries & Essentials',
  };

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'name', label: 'Name A-Z' },
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply filters
    if (filters.category.length > 0) {
      result = result.filter(p => filters.category.includes(p.category));
    }

    if (filters.priceRange.length > 0) {
      result = result.filter(p => {
        return filters.priceRange.some(range => {
          if (range === '0-5000') return p.price <= 5000;
          if (range === '5000-10000') return p.price > 5000 && p.price <= 10000;
          if (range === '10000-20000') return p.price > 10000 && p.price <= 20000;
          if (range === '20000+') return p.price > 20000;
          return false;
        });
      });
    }

    if (filters.rating.length > 0) {
      result = result.filter(p => {
        const rate = p.rating?.rate || 0;
        return filters.rating.some(rating => {
          if (rating === '4') return rate >= 4;
          if (rating === '3.5') return rate >= 3.5;
          if (rating === '3') return rate >= 3;
          return false;
        });
      });
    }

    if (filters.availability) {
      result = result.filter(p => {
        if (filters.availability === 'inStock') return p.inStock;
        if (filters.availability === 'outOfStock') return !p.inStock;
        return true;
      });
    }

    if (filters.discount.length > 0) {
      result = result.filter(p => {
        const discount = p.discount || 0;
        return filters.discount.some(range => {
          if (range === '0-10') return discount >= 0 && discount <= 10;
          if (range === '10-25') return discount > 10 && discount <= 25;
          if (range === '25-50') return discount > 25 && discount <= 50;
          if (range === '50+') return discount > 50;
          return false;
        });
      });
    }

    return result;
  }, [products, filters]);

  const clearAllFilters = () => {
    setFilters({
      category: [],
      priceRange: [],
      rating: [],
      availability: null,
      discount: [],
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Mobile filter toggle */}
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="lg:hidden mb-6 flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors w-full justify-center font-semibold"
        >
          <Menu size={18} />
          <span>Show Filters</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onClearFilters={clearAllFilters}
            />
          </aside>

          {/* Main content */}
          <div className="lg:col-span-4">
            {/* Header Section */}
            <div className="mb-8 pb-6 border-b border-gray-200">
              <h1 className="text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '2rem' }}>
                {filters.category.length === 0 ? 'Discover Products' : categoryLabels[filters.category[0]] || 'Products'}
              </h1>
              <p className="text-gray-600 text-base">
                {loading ? 'Loading...' : `Showing ${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`}
              </p>
            </div>

            {/* Controls bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              {/* Search */}
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-12 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-500 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                    <X size={18} className="text-gray-400 hover:text-gray-600 transition-colors" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="relative flex items-center gap-2 shrink-0">
                <SlidersHorizontal size={18} className="text-gray-600" />
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-3 pr-9 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 cursor-pointer font-medium transition-all"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Results */}
            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <div className="py-16 text-center">
                <p className="text-red-500 mb-3">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <EmptyState
                title="No products found"
                description="Try adjusting your search or filters to find what you're looking for."
                actionLabel="Clear Filters"
                actionPath="/products"
              />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

          {/* Mobile sidebar */}
          {showMobileFilters && (
            <>
              <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
                onClick={() => setShowMobileFilters(false)}
              />
              <div className="fixed inset-y-0 left-0 max-w-sm w-full bg-white z-40 lg:hidden overflow-y-auto shadow-2xl">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearFilters={clearAllFilters}
                  isMobile={true}
                  onClose={() => setShowMobileFilters(false)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
