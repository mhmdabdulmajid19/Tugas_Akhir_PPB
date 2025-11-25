// src/components/common/ClothingCard.jsx
import { Star } from "lucide-react";
import FavoriteButton from "./FavoriteButton";

export default function ClothingCard({ clothing, onClick }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div
      onClick={() => onClick(clothing.id)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={clothing.image_url}
          alt={clothing.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Featured Badge */}
        {clothing.is_featured && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Featured
          </div>
        )}

        {/* Favorite Button */}
        <div className="absolute top-3 right-3">
          <FavoriteButton clothingId={clothing.id} size="sm" />
        </div>

        {/* Stock Indicator */}
        {clothing.stock === 0 && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-lg font-bold">Stok Habis</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand */}
        {clothing.brand && (
          <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">{clothing.brand}</p>
        )}

        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm min-h-[40px]">
          {clothing.name}
        </h3>

        {/* Rating */}
        {clothing.average_rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
            <span className="text-xs text-gray-700 font-medium">
              {clothing.average_rating.toFixed(1)}
            </span>
            <span className="text-xs text-gray-500">
              ({clothing.review_count})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline justify-between mt-2">
          <span className="text-lg font-bold text-gray-900">
            {formatPrice(clothing.price)}
          </span>
          {clothing.stock > 0 && clothing.stock < 10 && (
            <span className="text-xs text-red-600 font-medium">
              Sisa {clothing.stock}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}