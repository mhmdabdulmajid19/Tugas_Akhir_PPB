import { User, Mail, MapPin, Calendar, Package } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import userService from "../services/userService";

/**
 * Profile page component
 */
export default function ProfilePage() {
  const { favorites } = useFavorites();
  const userId = userService.getUserIdentifier();

  const stats = [
    {
      icon: Package,
      label: "Orders",
      value: "0",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Package,
      label: "Favorites",
      value: favorites.length,
      color: "bg-red-100 text-red-600",
    },
    {
      icon: Package,
      label: "Reviews",
      value: "0",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Profile header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Guest User
              </h1>
              <p className="text-gray-600 mb-4">Welcome to Clothing Catalog</p>

              <div className="flex flex-col md:flex-row gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Mail size={16} />
                  <span>guest@example.com</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin size={16} />
                  <span>Indonesia</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Calendar size={16} />
                  <span>Joined 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 text-center"
            >
              <div
                className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4`}
              >
                <stat.icon size={24} />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* About section */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            About This App
          </h2>

          <div className="space-y-6 text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Clothing Catalog PWA
              </h3>
              <p>
                A modern Progressive Web Application for browsing and managing
                your favorite clothing items. Built with React, Vite, and
                Tailwind CSS.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Features</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Browse men's and women's clothing collections</li>
                <li>Add items to favorites for quick access</li>
                <li>Read and write product reviews</li>
                <li>Advanced search and filtering options</li>
                <li>Works offline with PWA capabilities</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Your User ID
              </h3>
              <div className="bg-gray-100 rounded-lg p-3 font-mono text-sm break-all">
                {userId}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <p className="text-sm text-gray-500">
                Version 1.0.0 | Made with ❤️ for Tugas Akhir Praktikum PPB
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}