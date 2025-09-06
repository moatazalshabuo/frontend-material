// import { Outlet, Navigate } from "react-router-dom";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

const RouteAuth: React.FC = () => {
  const auth = useAuth();

  return auth?.isloggend ? <Outlet /> : <Navigate to="/signin" replace />;
};

export default RouteAuth;