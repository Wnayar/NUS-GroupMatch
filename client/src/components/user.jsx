import { React } from "react";
import { Outlet } from "react-router-dom";

// Parent component to nest User Profile and Profile update form together
const User = () => {
  return (
    <div className="usermain">
      <Outlet />
    </div>
  );
};

export default User;
