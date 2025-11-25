import HeroSection from "../components/home/HeroSection";
import FeaturedSection from "../components/home/FeaturedSection";
import CategorySection from "../components/home/CategorySection";

/**
 * Home page component
 * @param {Object} props - Component props
 * @param {Function} props.onClothingClick - Clothing click handler
 * @param {Function} props.onNavigate - Navigation handler
 */
export default function HomePage({ onClothingClick, onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <HeroSection />
      <FeaturedSection onClothingClick={onClothingClick} />
      <CategorySection onCategoryClick={onNavigate} />
    </div>
  );
}