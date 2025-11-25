import { Filter, X } from "lucide-react";
import { useState } from "react";

/**
 * Filter bar component
 * @param {Object} props - Component props
 * @param {Function} props.onFilterChange - Filter change handler
 * @param {Object} props.filters - Current filters
 */
export default function FilterBar({ onFilterChange, filters }) {
  const [showFilters, setShowFilters] = useState(false);

  const handlePriceChange = (type, value) => {
    onFilterChange({
      ...filters,
      [type]: value ? parseInt(value) : undefined,
    });
  };

  const handleSortChange = (value) => {
    const sortMap = {
      newest: { sort_by: "created_at", order: "desc" },
      oldest: { sort_by: "created_at", order: "asc" },
      "price-asc": { sort_by: "price", order: "asc" },
      "price-desc": { sort_by: "price", order: "desc" },
      rating: { sort_by: "average_rating", order: "desc" },
    };

    onFilterChange({
      ...filters,
      ...sortMap[value],
    });
  };

  const resetFilters = () => {
    onFilterChange({});
  };

  return (
    <div className="mb-6">
      {/* Filter toggle button (mobile) */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden w-full px-4 py-3 bg-white border border-gray-300 rounded-lg flex items-center justify-between mb-4"
      >
        <span className="flex items-center gap-2">
          <Filter size={20} />
          <span className="font-medium">Filters</span>
        </span>
        {Object.keys(filters).length > 0 && (
          <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-full">
            {Object.keys(filters).length}
          </span>
        )}
      </button>

      {/* Filter panel */}
      <div
        className={`${
          showFilters ? "block" : "hidden"
        } md:block bg-white border border-gray-200 rounded-xl p-4 space-y-4`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Filters</h3>
          {Object.keys(filters).length > 0 && (
            <button
              onClick={resetFilters}
              className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <X size={16} />
              Reset
            </button>
          )}
        </div>

        {/* Price range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range
          </label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.min_price || ""}
              onChange={(e) => handlePriceChange("min_price", e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.max_price || ""}
              onChange={(e) => handlePriceChange("max_price", e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
            />
          </div>
        </div>

        {/* Sort by */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            onChange={(e) => handleSortChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
}