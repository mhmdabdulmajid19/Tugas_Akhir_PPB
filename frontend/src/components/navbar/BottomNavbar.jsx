import { Home, User, Heart, ShoppingBag } from "lucide-react";

/**
 * Bottom navigation bar for mobile
 * @param {Object} props - Component props
 * @param {string} props.currentPage - Current active page
 * @param {Function} props.onNavigate - Navigation handler
 */
export default function BottomNavbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "men", label: "Men", icon: ShoppingBag },
    { id: "women", label: "Women", icon: ShoppingBag },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50 shadow-lg">
      <div className="flex items-center justify-around max-w-sm mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center py-2 px-3 transition-colors duration-200 ${
                isActive ? "text-gray-900" : "text-gray-400"
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-xs font-medium mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}