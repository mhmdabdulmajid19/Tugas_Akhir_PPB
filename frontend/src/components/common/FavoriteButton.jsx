import { Heart } from "lucide-react";
import { useIsFavorited } from "../../hooks/useFavorites";

/**
 * Favorite button component
 * @param {Object} props - Component props
 * @param {string} props.clothingId - Clothing ID
 * @param {string} props.size - Button size (sm, md, lg)
 */
export default function FavoriteButton({ clothingId, size = "md" }) {
  const { isFavorited, loading, toggleFavorite } = useIsFavorited(clothingId);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleFavorite();
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all duration-200 ${
        isFavorited
          ? "bg-red-500 hover:bg-red-600 text-white"
          : "bg-white hover:bg-gray-100 text-gray-700"
      } shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
      title={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        size={iconSizes[size]}
        className={isFavorited ? "fill-current" : ""}
      />
    </button>
  );
}