import { useState } from 'react';
import { ChevronDown, X, Sliders } from 'lucide-react';
import { CATEGORIES } from '../../data/indianProducts';

export default function FilterSidebar({ filters, onFilterChange, onClearFilters, isMobile = false, onClose = null }) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    priceRange: true,
    rating: true,
    availability: true,
    discount: false,
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (categoryId) => {
    const newCategories = filters.category?.includes(categoryId)
      ? filters.category.filter(c => c !== categoryId)
      : [...(filters.category || []), categoryId];
    onFilterChange({ ...filters, category: newCategories });
  };

  const handlePriceChange = (range) => {
    const newPriceRanges = filters.priceRange?.includes(range)
      ? filters.priceRange.filter(p => p !== range)
      : [...(filters.priceRange || []), range];
    onFilterChange({ ...filters, priceRange: newPriceRanges });
  };

  const handleRatingChange = (rating) => {
    const newRatings = filters.rating?.includes(rating)
      ? filters.rating.filter(r => r !== rating)
      : [...(filters.rating || []), rating];
    onFilterChange({ ...filters, rating: newRatings });
  };

  const handleAvailabilityChange = (value) => {
    onFilterChange({ ...filters, availability: filters.availability === value ? null : value });
  };

  const handleDiscountChange = (range) => {
    const newDiscounts = filters.discount?.includes(range)
      ? filters.discount.filter(d => d !== range)
      : [...(filters.discount || []), range];
    onFilterChange({ ...filters, discount: newDiscounts });
  };

  const FilterSection = ({ title, sectionKey, children }) => (
    <div className="border-b border-gray-200 py-6 px-0">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full hover:bg-gray-50 transition-colors rounded px-3 py-2"
      >
        <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
        <ChevronDown
          size={18}
          className={`transition-transform text-gray-600 ${expandedSections[sectionKey] ? 'rotate-180' : ''}`}
        />
      </button>
      {expandedSections[sectionKey] && (
        <div className="mt-4 space-y-2.5 px-2">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 sticky top-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <Sliders size={18} className="text-indigo-600" />
          <h2 className="text-lg font-bold text-gray-900">Filters</h2>
        </div>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="px-0">
        <FilterSection title="Categories" sectionKey="category">
          <label className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={false}
              onChange={() => handleCategoryChange('all')}
              className="w-4 h-4 rounded accent-indigo-600"
            />
            <span className="text-sm text-gray-700">All Categories</span>
          </label>
          {CATEGORIES.map(cat => (
            <label key={cat.id} className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={filters.category?.includes(cat.id) || false}
                onChange={() => handleCategoryChange(cat.id)}
                className="w-4 h-4 rounded accent-indigo-600"
              />
              <span className="text-sm text-gray-700">{cat.name}</span>
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Price Range" sectionKey="priceRange">
          {['0-5000', '5000-10000', '10000-20000', '20000+'].map(range => (
            <label key={range} className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={filters.priceRange?.includes(range) || false}
                onChange={() => handlePriceChange(range)}
                className="w-4 h-4 rounded accent-indigo-600"
              />
              <span className="text-sm text-gray-700">
                {range === '0-5000' && '₹0 - ₹5,000'}
                {range === '5000-10000' && '₹5,000 - ₹10,000'}
                {range === '10000-20000' && '₹10,000 - ₹20,000'}
                {range === '20000+' && '₹20,000+'}
              </span>
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Rating" sectionKey="rating">
          {['4', '3.5', '3'].map(rating => (
            <label key={rating} className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={filters.rating?.includes(rating) || false}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4 rounded accent-indigo-600"
              />
              <span className="text-sm text-gray-700">{rating}⭐ & up</span>
            </label>
          ))}
        </FilterSection>

        <FilterSection title="Availability" sectionKey="availability">
          <label className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
            <input
              type="radio"
              name="availability"
              checked={filters.availability === 'inStock' || false}
              onChange={() => handleAvailabilityChange('inStock')}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-sm text-gray-700">In Stock</span>
          </label>
          <label className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
            <input
              type="radio"
              name="availability"
              checked={filters.availability === 'outOfStock' || false}
              onChange={() => handleAvailabilityChange('outOfStock')}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-sm text-gray-700">Out of Stock</span>
          </label>
        </FilterSection>

        <FilterSection title="Discount" sectionKey="discount">
          {['0-10', '10-25', '25-50', '50+'].map(range => (
            <label key={range} className="flex items-center gap-3 py-2.5 px-4 rounded hover:bg-indigo-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={filters.discount?.includes(range) || false}
                onChange={() => handleDiscountChange(range)}
                className="w-4 h-4 rounded accent-indigo-600"
              />
              <span className="text-sm text-gray-700">
                {range === '0-10' && 'Up to 10%'}
                {range === '10-25' && '10% - 25%'}
                {range === '25-50' && '25% - 50%'}
                {range === '50+' && '50%+'}
              </span>
            </label>
          ))}
        </FilterSection>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-100 space-y-2">
        <button
          onClick={onClearFilters}
          className="w-full px-4 py-2.5 border border-indigo-200 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-semibold"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}
