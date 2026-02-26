import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal, ChevronDown, Search, X, Menu } from 'lucide-react';
import { indianProducts } from '../data/indianProducts';
import { formatPrice } from '../utils/currency';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import FilterSidebar from '../components/FilterSidebar/FilterSidebar';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  
  const [filters, setFilters] = useState({
    category: [],
    priceRange: [],
    rating: [],
    availability: null,
    discount: [],
  });

  const [sortBy, setSortBy] = useState('default');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'name', label: 'Name A-Z' },
  ];

  const filteredAndSorted = useMemo(() => {
    let result = [...indianProducts];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.category.length > 0) {
      result = result.filter(p => filters.category.includes(p.category));
    }

    // Price filter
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

    // Rating filter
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

    // Availability filter
    if (filters.availability) {
      result = result.filter(p => {
        if (filters.availability === 'inStock') return p.inStock;
        if (filters.availability === 'outOfStock') return !p.inStock;
        return true;
      });
    }

    // Discount filter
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

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, filters, sortBy]);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Mobile filter toggle */}
      <button
        onClick={() => setShowMobileFilters(!showMobileFilters)}
        className="lg:hidden mb-4 flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors w-full justify-center"
      >
        <Menu size={18} />
        <span>Show Filters</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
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
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-gray-900 mb-1" style={{ fontWeight: 700, fontSize: '1.75rem' }}>
              Search Results
            </h1>
            <p className="text-gray-500 text-sm">
              {searchQuery && `Showing results for "${searchQuery}"`}
              {filteredAndSorted.length > 0 && ` - ${filteredAndSorted.length} product${filteredAndSorted.length !== 1 ? 's' : ''} found`}
            </p>
          </div>

          {/* Search and Sort bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            {/* Search input */}
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                placeholder="Search products..."
                disabled
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 outline-none opacity-75"
              />
            </div>

            {/* Sort */}
            <div className="relative flex items-center gap-1.5 shrink-0">
              <SlidersHorizontal size={15} className="text-gray-400" />
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:border-indigo-300 cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredAndSorted.length === 0 ? (
            <EmptyState
              title={searchQuery ? 'No products found' : 'Enter a search query'}
              description={searchQuery 
                ? 'Try adjusting your search terms or filters to find what you\'re looking for.'
                : 'Use the search bar to find products.'}
              actionLabel="Browse All Products"
              actionPath="/products"
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredAndSorted.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Mobile sidebar */}
        {showMobileFilters && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={() => setShowMobileFilters(false)}
            />
            <div className="fixed inset-y-0 left-0 w-80 bg-white z-40 lg:hidden overflow-y-auto">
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
  );
}
