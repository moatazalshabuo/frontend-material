import { useRef, useEffect } from "react";
import '../../../style/animations.css';
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;

  // جديد:
  variant?: "center" | "side";     // default: center
  side?: "left" | "right";         // لمودال جانبي
  width?: number | string;         // عرض الدروار، مثال: 420 أو "28rem"
  closeOnOverlay?: boolean;        // default: true
  ariaTitle?: string;              // عنوان لأغراض الوصولية
}

export const SideModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className,
  showCloseButton = true,
  isFullscreen = false,
  variant = "center",
  side = "right",
  width = "28rem",
  closeOnOverlay = true,
  ariaTitle = "Modal dialog",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // ESC to close
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // lock body scroll
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev || "unset";
      };
    }
  }, [isOpen]);

  // focus the panel when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => modalRef.current?.focus(), 0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isSide = variant === "side";
  const isRight = side === "right";

  const baseOverlay =
    "fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[2px] transition-opacity duration-300";
  const baseWrapper =
    "fixed inset-0 z-[9999] flex items-center justify-center";
  const basePanel =
    "outline-none focus:outline-none dark:bg-gray-900 bg-white";

  // center modal styles
  const centerPanel = isFullscreen
    ? "w-full h-full"
    : "relative w-full max-w-2xl rounded-3xl shadow-2xl";

  // side drawer styles
  const sideWrapper = `fixed inset-0 z-[99999]`;
  const sideContainer = `absolute top-0 ${isRight ? "right-0" : "left-0"} h-svh shadow-2xl ${
    isRight ? "rounded-l-3xl" : "rounded-r-3xl"
  }`;

  const panelStyle: React.CSSProperties = isSide
    ? { width: typeof width === "number" ? `${width}px` : width }
    : {};

  return (
    <div
      className={isSide ? sideWrapper : baseWrapper + 'fade-in'}
      role="dialog"
      aria-modal="true"
      aria-label={ariaTitle}
    >
      {/* Overlay */}
      {!isFullscreen && (
        <div
          className={baseOverlay}
          onClick={() => {
            if (closeOnOverlay) onClose();
          }}
        />
      )}

      {/* Panel */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className={
          isSide
            ? `${basePanel} ${sideContainer} ${className ?? ""} 
               transition-transform duration-300 will-change-transform
               ${isRight ? "translate-x-0" : "translate-x-0"}`
            : `${basePanel} ${centerPanel} ${className ?? ""}`
        }
        style={panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        {/* أنيميشن انزلاق جانبي بسيط عبر تلاعب بالـ transform عند mount */}
        {isSide && (
          <SlideIn side={side}>
            {showCloseButton && (
              <button
                onClick={onClose}
                className={`absolute top-4 ${
                  isRight ? "left-4" : "right-4"
                } z-10 flex h-10 w-10 items-center justify-center rounded-full 
                           bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700
                           dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white`}
                aria-label="Close"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            )}
            <div className="h-svh overflow-y-auto p-5">{children}</div>
          </SlideIn>
        )}

        {!isSide && (
          <>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6"
                aria-label="Close"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            )}
            <div className={isFullscreen ? "w-full h-full" : "p-5" }>{children}</div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * مكوّن بسيط يضيف أنيميشن انزلاق من اليمين/اليسار عند mount
 * بدون مكتبات — يعتمد على inline style + transition.
 */
function SlideIn({
  children,
  side,
}: {
  children: React.ReactNode;
  side: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // بداية خارج الشاشة
    el.style.transform = side === "right" ? "translateX(100%)" : "translateX(-100%)";
    el.style.transition = "transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1)";
    requestAnimationFrame(() => {
      el.style.transform = "translateX(0)";
    });
    return () => {
      // عند الخروج نعكس الحركة
      el.style.transform = side === "right" ? "translateX(100%)" : "translateX(-100%)";
    };
  }, [side]);

  return <div ref={ref}>{children}</div>;
}
