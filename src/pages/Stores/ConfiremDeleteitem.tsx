import { FaCheck, FaExclamationTriangle, FaTrash } from "react-icons/fa";

export const ConfirmDialog: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  type?: "warning" | "danger" | "success";
}> = ({ isOpen, onClose, onConfirm, title, message, type = "warning" }) => {
  if (!isOpen) return null;

  const typeConfig = {
    warning: {
      icon: FaExclamationTriangle,
      iconColor: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    danger: { icon: FaTrash, iconColor: "text-red-600", bgColor: "bg-red-100" },
    success: {
      icon: FaCheck,
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
    },
  };

  const config = typeConfig[type];
  const IconComponent = config.icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex items-center mb-4">
          <div
            className={`w-10 h-10 ${config.bgColor} rounded-full flex items-center justify-center mr-3`}
          >
            <IconComponent className={`text-lg ${config.iconColor}`} />
          </div>
          <h3 className="text-lg font-medium text-slate-900">{title}</h3>
        </div>
        <p className="text-slate-600 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
              type === "danger"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
