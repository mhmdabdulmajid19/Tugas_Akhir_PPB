import { Star } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";
import FavoriteButton from "./FavoriteButton";

/**
 * Clothing card component
 * @param {Object} props - Component props
 * @param {Object} props.clothing - Clothing data
 * @param {Function} props.onClick - Click handler
 */
export default function ClothingCard({ clothing, onClick }) {
  return (
    <div
      onClick={() => onClick(clothing.id)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={clothing.image_url}
          alt={clothing.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Featured badge */}
        {clothing.is_featured && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
            Featured
          </div>
        )}

        {/* Favorite button */}
        <div className="absolute top-3 right-3">
          <FavoriteButton clothingId={clothing.id} size="sm" />
        </div>

        {/* Stock indicator */}
        {clothing.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="text-white text-lg font-bold">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand */}
        {clothing.brand && (
          <p className="text-sm text-gray-500 mb-1">{clothing.brand}</p>
        )}

        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[48px]">
          {clothing.name}
        </h3>

        {/* Rating */}
        {clothing.average_rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-700 font-medium">
              {clothing.average_rating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500">
              ({clothing.review_count})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {formatCurrency(clothing.price)}
          </span>
          {clothing.stock > 0 && clothing.stock < 10 && (
            <span className="text-xs text-red-600 font-medium">
              Only {clothing.stock} left
            </span>
          )}
        </div>
      </div>
    </div>
  );
}