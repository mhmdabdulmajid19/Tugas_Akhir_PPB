import { ArrowRight } from "lucide-react";

/**
 * Category navigation section
 * @param {Object} props - Component props
 * @param {Function} props.onCategoryClick - Category click handler
 */
export default function CategorySection({ onCategoryClick }) {
  const categories = [
    {
      id: "men",
      name: "Men's Collection",
      description: "Explore premium men's clothing",
      image:
        "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=600&fit=crop",
      gradient: "from-blue-600 to-blue-800",
    },
    {
      id: "women",
      name: "Women's Collection",
      description: "Discover elegant women's fashion",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=600&fit=crop",
      gradient: "from-pink-600 to-pink-800",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600">Choose your style destination</p>
        </div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => onCategoryClick(category.id)}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Background image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-60 group-hover:opacity-70 transition-opacity`}
              ></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                <p className="text-white text-opacity-90 mb-4">
                  {category.description}
                </p>
                <button className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                  Shop Now
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}