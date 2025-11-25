import { useClothing } from "../../hooks/useClothing";
import ClothingCard from "../common/ClothingCard";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorMessage from "../common/ErrorMessage";

/**
 * Featured clothing section component
 * @param {Object} props - Component props
 * @param {Function} props.onClothingClick - Click handler
 */
export default function FeaturedSection({ onClothingClick }) {
  const { clothing, loading, error, refetch } = useClothing({
    is_featured: true,
    limit: 6,
  });

  if (loading) return <LoadingSpinner text="Loading featured items..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (clothing.length === 0) return null;

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Collection
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked items that define style and comfort
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
          {clothing.map((item) => (
            <ClothingCard
              key={item.id}
              clothing={item}
              onClick={onClothingClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}