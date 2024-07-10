import { Outlet } from "react-router-dom";
import Navigationbar from "../general/navigationbar";

// Parent component to nest User Profile and Profile update form together
const User = () => {
  return (
    <div className="usermain">
      <Navigationbar />
      <Outlet />
    </div>
  );
};

export default User;
