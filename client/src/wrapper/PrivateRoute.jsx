// can be removed if everything works alright

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

/*
Wrapper component that checks user is logged in before allowing access to main page.
*/
const PrivateRoute = ({ children }) => {
  const user = useAuth();
  if (!user.token) {
    return <Navigate to="/" />;
  }
  return children;
};

export default PrivateRoute;
