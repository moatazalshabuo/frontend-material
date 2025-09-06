import { StoreType } from "../../Models/Store";
import { FaStore, FaEye, FaEdit,} from "react-icons/fa";
import { useState } from "react";
import { BACKEND_URL } from "../../consent/api";

interface StoreCardProps {
  store: StoreType;
  onView?: (store: StoreType) => void;
  onEdit?: (store: StoreType) => void;
  onDelete?: (store: StoreType) => void;
}

export default function StoreCard({ 
  store, 
  onView, 
  onEdit, 
  onDelete 
}: StoreCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-300 group">
      {/* Image Section */}
      <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        
        {!imageError && store.image ? (
          <img
            src={BACKEND_URL+store.image}
            alt={store.name}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              imageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
              <FaStore className="text-blue-600 text-2xl" />
            </div>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <button
              onClick={() => onView?.(store)}
              className="bg-white bg-opacity-90 hover:bg-opacity-100 text-slate-700 p-2 rounded-full transition-all duration-200 transform hover:scale-110"
              title="View Store"
            >
              <FaEye className="text-sm" />
            </button>
            <button
              onClick={() => onEdit?.(store)}
              className="bg-white bg-opacity-90 hover:bg-opacity-100 text-slate-700 p-2 rounded-full transition-all duration-200 transform hover:scale-110"
              title="Edit Store"
            >
              <FaEdit className="text-sm" />
            </button>
           {/*  <button
              onClick={() => onDelete?.(store)}
              className="bg-white bg-opacity-90 hover:bg-opacity-100 text-red-600 p-2 rounded-full transition-all duration-200 transform hover:scale-110"
              title="Delete Store"
            >
              <FaTrash className="text-sm" />
            </button> */}
          </div>
        </div>

        {/* Store ID Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-white bg-opacity-90 backdrop-blur-sm text-yellow-600 px-2 py-1 rounded-md text-xs font-medium">
            ID: {store.id}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Store Name */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-900 mb-1 line-clamp-2 leading-tight">
            {store.name}
          </h3>
          <div className="flex items-center text-sm text-slate-500">
            <FaStore className="mr-1.5 text-xs" />
            <span>Store #{store.id}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => onView?.(store)}
            className="flex-1 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center"
          >
            <FaEye className="mr-1.5 text-xs" />
            View
          </button>
          <button
            onClick={() => onEdit?.(store)}
            className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center"
          >
            <FaEdit className="mr-1.5 text-xs" />
            Edit
          </button>
        </div>
      </div>

      {/* Bottom Border Animation */}
      <div className="h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    </div>
  );
}