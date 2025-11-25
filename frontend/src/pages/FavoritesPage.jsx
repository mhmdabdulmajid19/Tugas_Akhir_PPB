// src/pages/FavoritesPage.jsx (GANTI SELURUH FILE)
import { useFavorites } from "../hooks/useFavorites";
import ClothingCard from "../components/common/ClothingCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import { Heart } from "lucide-react";

export default function FavoritesPage({ onClothingClick }) {
  const { favorites, loading, error, refetch } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-6 pb-24 md:pb-8">
        {/* Page Header */}
        <div className="mb-6 text-center">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart className="w-7 h-7 text-red-600 fill-current" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Favorit Saya
          </h1>
          <p className="text-gray-600 text-sm">
            Item yang telah Anda simpan
            {favorites.length > 0 && (
              <span className="ml-1 text-gray-900 font-semibold">
                ({favorites.length})
              </span>
            )}
          </p>
        </div>

        {/* Loading State */}
        {loading && <LoadingSpinner text="Memuat favorit..." />}

        {/* Error State */}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {/* Empty State */}
        {!loading && !error && favorites.length === 0 && (
          <EmptyState
            icon={Heart}
            title="Belum ada favorit"
            description="Mulai jelajahi dan tambahkan item ke favorit Anda!"
          />
        )}

        {/* Favorites Grid - MOBILE FIRST: 2 kolom */}
        {!loading && !error && favorites.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {favorites.map((item) => (
              <ClothingCard
                key={item.id}
                clothing={item}
                onClick={onClothingClick}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}