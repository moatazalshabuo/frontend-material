// context/AppContext.tsx
import React, { createContext, useContext } from "react";
import { toast, ToastContainer } from "react-toastify";

interface AppContextType {
  onToggleToast: (msg: string, type?: "success" | "error" | "info" | "warning") => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const onToggleToast = (
    msg: string,
    type: "success" | "error" | "info" | "warning" = "success"
  ) => {
    toast[type](msg); // toast.success, toast.error, etc.
  };

  return (
    <AppContext.Provider value={{ onToggleToast }}>
      {children}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
