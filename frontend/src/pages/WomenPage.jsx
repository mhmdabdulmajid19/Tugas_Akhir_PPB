import { useState } from "react";
import { useClothing } from "../hooks/useClothing";
import ClothingCard from "../components/common/ClothingCard";
import SearchBar from "../components/common/SearchBar";
import FilterBar from "../components/common/FilterBar";
import Pagination from "../components/common/Pagination";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";

/**
 * Women's clothing page component
 * @param {Object} props - Component props
 * @param {Function} props.onClothingClick - Clothing click handler
 */
export default function WomenPage({ onClothingClick }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const { clothing, loading, error, pagination, refetch } = useClothing({
    gender: "women",
    search: searchQuery || undefined,
    page,
    limit: 12,
    ...filters,
  });

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Page header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Women's Clothing
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore elegant women's fashion for every occasion
          </p>
        </div>

        {/* Search bar */}
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search women's clothing..."
        />

        {/* Filter bar */}
        <FilterBar onFilterChange={handleFilterChange} filters={filters} />

        {/* Loading state */}
        {loading && <LoadingSpinner text="Loading women's clothing..." />}

        {/* Error state */}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {/* Empty state */}
        {!loading && !error && clothing.length === 0 && (
          <EmptyState
            title="No items found"
            description="Try adjusting your search or filters"
          />
        )}

        {/* Clothing grid */}
        {!loading && !error && clothing.length > 0 && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {clothing.map((item) => (
                <ClothingCard
                  key={item.id}
                  clothing={item}
                  onClick={onClothingClick}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}