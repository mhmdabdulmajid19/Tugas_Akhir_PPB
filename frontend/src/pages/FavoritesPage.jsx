import { useFavorites } from "../hooks/useFavorites";
import ClothingCard from "../components/common/ClothingCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import { Heart } from "lucide-react";

/**
 * Favorites page component
 * @param {Object} props - Component props
 * @param {Function} props.onClothingClick - Clothing click handler
 */
export default function FavoritesPage({ onClothingClick }) {
  const { favorites, loading, error, refetch } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Page header */}
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-red-600 fill-current" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            My Favorites
          </h1>
          <p className="text-gray-600">
            Items you've saved for later
            {favorites.length > 0 && (
              <span className="ml-2 text-gray-900 font-semibold">
                ({favorites.length} {favorites.length === 1 ? "item" : "items"})
              </span>
            )}
          </p>
        </div>

        {/* Loading state */}
        {loading && <LoadingSpinner text="Loading your favorites..." />}

        {/* Error state */}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {/* Empty state */}
        {!loading && !error && favorites.length === 0 && (
          <EmptyState
            icon={Heart}
            title="No favorites yet"
            description="Start exploring and add items to your favorites!"
          />
        )}

        {/* Favorites grid */}
        {!loading && !error && favorites.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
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