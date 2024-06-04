import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../wrapper/AuthProvider";

const Mainpage = () => {
  const user = useAuth();
  return (
    <div className="Mainpage">
      This is the main page.
      <Link to={`/${user.username}`}> User Profile </Link>
    </div>
  );
};

export default Mainpage;
