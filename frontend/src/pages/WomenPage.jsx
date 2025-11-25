// src/pages/WomenPage.jsx (GANTI SELURUH FILE)
import { useState } from "react";
import { useClothing } from "../hooks/useClothing";
import ClothingCard from "../components/common/ClothingCard";
import SearchBar from "../components/common/SearchBar";
import FilterBar from "../components/common/FilterBar";
import Pagination from "../components/common/Pagination";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";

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
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-6 pb-24 md:pb-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pakaian Wanita
          </h1>
          <p className="text-gray-600 text-sm">
            Jelajahi koleksi fashion wanita yang elegan
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          onSearch={handleSearch}
          placeholder="Cari pakaian wanita..."
        />

        {/* Filter Bar */}
        <FilterBar onFilterChange={handleFilterChange} filters={filters} />

        {/* Loading State */}
        {loading && <LoadingSpinner text="Memuat pakaian wanita..." />}

        {/* Error State */}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {/* Empty State */}
        {!loading && !error && clothing.length === 0 && (
          <EmptyState
            title="Tidak ada item"
            description="Coba ubah pencarian atau filter Anda"
          />
        )}

        {/* Clothing Grid - MOBILE FIRST: 2 kolom, tablet 3, desktop 4 */}
        {!loading && !error && clothing.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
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