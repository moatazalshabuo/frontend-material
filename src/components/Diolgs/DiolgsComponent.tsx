import { ReactNode, useEffect } from 'react';
import { X, User, } from 'lucide-react';
import '../../style/animations.css';
interface AddUserModalProps {
  titleDiolg: string;
  closed: boolean;
  onClose: () => void;
  onOpen : ()=> void;
  children: ReactNode;
  titleIcon?: ReactNode;
  size?: 'sm' | 'md' | 'lg' |'xl';
}

const sizeClasses = {sm:'m-w-sm',md:'max-w-3xl',lg:'max-w-5xl',xl:''}
const CustomModal = ({
  titleDiolg,
  closed,
  onClose,
  onOpen,
  children,
  titleIcon,
  size = 'md',
}: AddUserModalProps) => {

 const modal_size = 
  useEffect
  return (
    <div className="">
      {/* Trigger Button */}
    
      {closed && (
        <div className="fixed inset-0  backdrop-blur-sm flex items-center justify-center z-99999 p-4 fade-in" style={{backgroundColor:'rbga(0,0,0,0.5)'}}>
          <div className={`bg-white rounded-2xl shadow-2xl ${sizeClasses[size]} w-full max-h-[90vh] overflow-y-auto transform border border-gray-100`}>
            <div className="relative">
              {/* Header */}
              <div className="bg-white border-b border-gray-100 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     
                    <h2 className="text-xl font-bold text-gray-900">{titleDiolg}</h2>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      
                    }}
                    className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {children}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomModal;