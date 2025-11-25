// frontend/src/pages/DetailPage.jsx
import { useState } from 'react';
import { useClothingDetail } from '../hooks/useClothing';
import { useReviews, useCreateReview } from '../hooks/useReviews';
import { useIsFavorited } from '../hooks/useFavorites';
import userService from '../services/userService';
import { formatCurrency, formatDate } from '../utils/helpers';
import {
  ArrowLeft,
  Heart,
  Star,
  Package,
  Ruler,
  Palette,
  Tag,
  Send,
  Share2,
  ShoppingCart
} from 'lucide-react';
import FavoriteButton from '../components/common/FavoriteButton';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

/**
 * Detail page for clothing item
 * @param {Object} props - Component props
 * @param {string} props.clothingId - Clothing ID
 * @param {Function} props.onBack - Back navigation callback
 */
export default function DetailPage({ clothingId, onBack }) {
  const { clothing, loading, error, refetch } = useClothingDetail(clothingId);
  const { reviews, loading: reviewsLoading, refetch: refetchReviews } = useReviews(clothingId);
  const { createReview, loading: createLoading } = useCreateReview();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  // Handle review submission
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const reviewData = {
      user_identifier: userService.getUserIdentifier(),
      rating,
      comment: comment.trim(),
    };

    const success = await createReview(clothingId, reviewData);
    if (success) {
      setComment('');
      setRating(5);
      setShowReviewForm(false);
      refetchReviews();
    }
  };

  // Handle share
  const handleShare = async () => {
    const shareUrl = `${window.location.origin}?clothingId=${clothingId}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: clothing?.name,
          text: `Check out ${clothing?.name} on Clothing Catalog!`,
          url: shareUrl,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareUrl);
      alert('Link disalin ke clipboard!');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <LoadingSpinner text="Memuat detail pakaian..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    );
  }

  // Not found state
  if (!clothing) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Pakaian Tidak Ditemukan</h2>
          <p className="text-gray-600 mb-6">Item yang Anda cari tidak tersedia</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  // Available sizes and colors (you can customize this)
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Black', 'White', 'Navy', 'Gray', 'Red'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Kembali</span>
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Bagikan"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Image Section */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="relative aspect-[3/4] bg-white rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={clothing.image_url}
                  alt={clothing.name}
                  className="w-full h-full object-cover"
                />
                {/* Featured Badge */}
                {clothing.is_featured && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    Featured
                  </div>
                )}
                {/* Favorite Button */}
                <div className="absolute top-4 right-4">
                  <FavoriteButton clothingId={clothing.id} size="lg" />
                </div>
                {/* Stock Badge */}
                {clothing.stock === 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                    <span className="text-white text-xl font-bold">Stok Habis</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              {clothing.brand && (
                <p className="text-sm text-gray-500 mb-2">{clothing.brand}</p>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {clothing.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  {formatCurrency(clothing.price)}
                </span>
                {clothing.original_price && clothing.original_price > clothing.price && (
                  <span className="text-xl text-gray-500 line-through">
                    {formatCurrency(clothing.original_price)}
                  </span>
                )}
              </div>
              
              {/* Rating */}
              {clothing.average_rating > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(clothing.average_rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {clothing.average_rating.toFixed(1)} ({clothing.review_count} ulasan)
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            {clothing.description && (
              <div className="border-t border-b border-gray-200 py-6">
                <h3 className="font-semibold text-gray-900 mb-2">Deskripsi</h3>
                <p className="text-gray-600 leading-relaxed">{clothing.description}</p>
              </div>
            )}

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Ruler className="w-5 h-5" />
                Pilih Ukuran
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 border rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-900'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Pilih Warna
              </h3>
              <div className="flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`py-2 px-4 border rounded-lg font-medium transition-all ${
                      selectedColor === color
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-900'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-800">
                <Package className="w-5 h-5" />
                <span className="font-medium">
                  {clothing.stock > 0 ? (
                    <>Stok tersedia: {clothing.stock} item</>
                  ) : (
                    <>Stok habis</>
                  )}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              disabled={clothing.stock === 0 || !selectedSize || !selectedColor}
              className="w-full py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              {clothing.stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
            </button>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm text-gray-500 mb-1">Kategori</p>
                <p className="font-medium capitalize">{clothing.category?.name || clothing.gender}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Gender</p>
                <p className="font-medium capitalize">{clothing.gender}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Ulasan ({reviews?.length || 0})
            </h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              {showReviewForm ? 'Batal' : 'Tulis Ulasan'}
            </button>
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        } hover:scale-110 transition-transform`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Komentar (Opsional)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Bagikan pengalaman Anda..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={createLoading}
                className="w-full md:w-auto px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {createLoading ? 'Mengirim...' : 'Kirim Ulasan'}
              </button>
            </form>
          )}

          {/* Reviews List */}
          {reviewsLoading ? (
            <LoadingSpinner text="Memuat ulasan..." />
          ) : reviews && reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {review.user_identifier}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(review.created_at)}
                    </p>
                  </div>
                  {review.comment && (
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Star className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">Belum ada ulasan</p>
              <p className="text-gray-400 text-sm mt-1">
                Jadilah yang pertama memberikan ulasan!
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}