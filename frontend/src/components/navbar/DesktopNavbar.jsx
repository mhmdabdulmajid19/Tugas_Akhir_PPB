import { Home, User, Heart, ShoppingBag } from "lucide-react";

/**
 * Desktop navigation bar
 * @param {Object} props - Component props
 * @param {string} props.currentPage - Current active page
 * @param {Function} props.onNavigate - Navigation handler
 */
export default function DesktopNavbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "men", label: "Men's Clothing" },
    { id: "women", label: "Women's Clothing" },
    { id: "favorites", label: "Favorites" },
    { id: "profile", label: "Profile" },
  ];

  return (
    <nav className="hidden md:block shadow-md border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate("home")}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl flex items-center justify-center">
              <ShoppingBag className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Clothing Catalog
              </h1>
              <p className="text-xs text-gray-500">Your Style, Your Choice</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-3 text-base font-medium transition-all duration-200 border-b-2 ${
                  currentPage === item.id
                    ? "text-gray-900 border-gray-900"
                    : "text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}