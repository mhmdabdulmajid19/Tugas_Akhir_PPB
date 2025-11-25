import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Pagination component
 * @param {Object} props - Component props
 * @param {Object} props.pagination - Pagination data
 * @param {Function} props.onPageChange - Page change handler
 */
export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.total_pages <= 1) {
    return null;
  }

  const { page, total_pages, total } = pagination;

  return (
    <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-gray-700 flex items-center gap-2"
      >
        <ChevronLeft size={20} />
        Previous
      </button>

      {/* Page info */}
      <div className="flex flex-col md:flex-row items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2">
        <span className="text-gray-700 font-semibold">
          Page {page} of {total_pages}
        </span>
        <span className="text-gray-500 text-sm">({total} items)</span>
      </div>

      {/* Next button */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === total_pages}
        className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-gray-700 flex items-center gap-2"
      >
        Next
        <ChevronRight size={20} />
      </button>
    </div>
  );
}