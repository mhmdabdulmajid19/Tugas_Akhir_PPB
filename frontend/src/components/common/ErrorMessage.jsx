// frontend/src/components/common/ErrorMessage.jsx
import { AlertCircle, RefreshCw } from 'lucide-react';

/**
 * Error message component with retry functionality
 * @param {Object} props - Component props
 * @param {string} props.message - Error message to display
 * @param {Function} props.onRetry - Retry callback function
 * @param {string} props.title - Error title (optional)
 */
export default function ErrorMessage({ 
  message = 'Terjadi kesalahan', 
  onRetry,
  title = 'Oops! Terjadi Kesalahan'
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md w-full">
        {/* Error Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        {/* Error Title */}
        <h3 className="text-xl font-bold text-red-800 text-center mb-2">
          {title}
        </h3>

        {/* Error Message */}
        <p className="text-red-600 text-center mb-6">
          {message}
        </p>

        {/* Retry Button */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all font-medium flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            Coba Lagi
          </button>
        )}

        {/* Additional Info */}
        <p className="text-xs text-red-500 text-center mt-4">
          Jika masalah berlanjut, silakan hubungi administrator
        </p>
      </div>
    </div>
  );
}