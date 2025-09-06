import  { useState } from 'react';
import { FaStore, FaEye, FaShoppingCart, FaCalendarAlt } from 'react-icons/fa';
import { colors } from '../../utilti/colors';
import { getStatusColor, getStatusText,  } from '../../utilti/state';

export const StoreCard = ({ 
  store = {
    id: 1,
    name: "متجر الإلكترونيات الذكية",
    image: null,
    orders: 25,
    date: "2024-03-15",
    status: "pending"
  }, 
  onView, 

}:{store:{id:number,name:string,image:string | null , orders:number,date:string,status:string},onView:()=>void}) => {
  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };


  const formatDate = (dateString:any) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };


const statusStyle = getStatusColor(store.status);
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-yellow-200 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-500 group transform hover:-translate-y-1">
      {/* Image Section */}
      <div className="relative h-48 bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-orange-400 border-t-transparent"></div>
          </div>
        )}
        
        {!imageError && store.image ? (
          <img
            src={store.image}
            alt={store.name}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-yellow-50 to-yellow-100">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FaStore className="text-white text-3xl" />
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <div className={`${statusStyle.bg} ${statusStyle.border} border backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center space-x-2`}>
            <div className={`w-2 h-2 rounded-full ${statusStyle.dot} animate-pulse`}></div>
            <span className={`${statusStyle.text} text-xs font-semibold`}>
              {getStatusText(store.status)}
            </span>
          </div>
        </div>

        {/* Store ID Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-black bg-opacity-60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold">
            ID: {store.id}
          </span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-all duration-500 flex items-end justify-center pb-8">
          <div className="flex space-x-3 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <button
              onClick={onView}
              className="bg-white hover:bg-blue-50 text-slate-700 hover:text-yellow-600 p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
              title="View Store"
            >
              <FaEye className="text-lg" />
            </button>
            
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Store Name */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-300">
            {store.name}
          </h3>
        </div>

        {/* Store Statistics */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          {/* Orders Count */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 border border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-500 rounded-lg flex items-center justify-center">
                <FaShoppingCart className="text-white text-sm" />
              </div>
              <div>
                <p className="text-gray-600 text-xs font-medium">New Requests</p>
                <p className="text-gray-800 text-lg font-bold">{store.orders}</p>
              </div>
            </div>
          </div>

          {/* Date */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-3 border border-green-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <FaCalendarAlt className="text-white text-sm" />
              </div>
              <div>
                <p className="text-green-600 text-xs font-medium">Date</p>
                <p className="text-green-800 text-sm font-bold">{formatDate(store.date)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onView}
            style={{color:`${colors.primaryColor}`,}}
            className="flex-1  py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FaEye className="mr-2 text-sm" />
            View Details
          </button>
          
        </div>
      </div>

      {/* Bottom Accent Line */}
        <div className="h-1 bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
    </div>
  );
};
