import { Package } from "lucide-react";

/**
 * Empty state component
 * @param {Object} props - Component props
 * @param {string} props.icon - Icon component
 * @param {string} props.title - Title text
 * @param {string} props.description - Description text
 */
export default function EmptyState({
  icon: Icon = Package,
  title = "No items found",
  description = "There are no items to display at the moment.",
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-center max-w-md">{description}</p>
    </div>
  );
}