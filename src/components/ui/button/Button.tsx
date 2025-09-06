import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode; // Button text or content
  size?: "sm" | "md"; // Button size
  variant?:
    | "primary"
    | "outline"
    | "none"
    | "info"
    | "danger"
    | "warning"
    | "success"; // Button variant
  startIcon?: ReactNode; // Icon before the text
  endIcon?: ReactNode; // Icon after the text
  onClick?: () => void; // Click handler
  disabled?: boolean; // Disabled state
  className?: string; // Disabled state'
  style?: React.CSSProperties;
  type?: "button" | "submit";
}

const Button: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  style = {},
}) => {
  // Size Classes
  const sizeClasses = {
    sm: "px-2 py-2 text-sm",
    md: "px-5 py-3.5 text-sm",
  };

  // Variant Classes
  const variantClasses = {
    primary:
      "bg-[#F1C04B] text-white shadow-theme-xs hover:bg-[#eab308] disabled:bg-yellow-300",

    outline:
      "bg-white text-[#eab308] border border-[#eab308]  hover:bg-[#eab308] hover:text-white ",

    success: "bg-[#4CAF50] text-white hover:bg-[#43a047] disabled:bg-green-300",

    warning:
      "bg-[#F59E0B] text-white hover:bg-[#d97706] disabled:bg-yellow-300",

    danger: "bg-[#EF4444] text-white hover:bg-[#dc2626] disabled:bg-red-300",

    info: "bg-[#3B82F6] text-white hover:bg-[#2563eb] disabled:bg-blue-300",
    none: "",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition ${variantClasses[variant]}  ${className} ${
        sizeClasses[size]
      } ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
};

export default Button;
