import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";

/**
 * Splash screen component
 * @param {Object} props - Component props
 * @param {Function} props.onComplete - Callback when splash is complete
 */
export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => {
              if (typeof onComplete === "function") onComplete();
            }, 300);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Logo */}
      <div className="mb-8 animate-bounce">
        <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center">
          <ShoppingBag className="text-gray-900" size={48} />
        </div>
      </div>

      {/* App name */}
      <h1 className="text-4xl font-bold mb-2">Clothing Catalog</h1>
      <p className="text-gray-300 mb-12">Your Style, Your Choice</p>

      {/* Loading bar */}
      <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Loading text */}
      <p className="mt-4 text-sm text-gray-400">Loading {progress}%</p>
    </div>
  );
}