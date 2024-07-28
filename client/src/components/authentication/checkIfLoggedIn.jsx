import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./login";
import dashboard from "../dashboard/dashboard";
import protectedFetch from "../protectedFetch";

const CheckIfLoggedIn = () => {
  const navigate = useNavigate();
  async function checkLogin() {
    let res = await fetch("http://localhost:5050/user/checkLoggedIn", {
      credentials: "include",
    });
    res = await res.json();
    if (res.failedAuthentication) {
      navigate("/");
    } else if (res.loggedIn) {
      navigate("/dashboard");
    } else if (res.authenticationError) {
      throw new Error(res.authenticationError);
    }
  }

  useEffect(() => {
    try {
      checkLogin();
    } catch (err) {
      console.error(err);
    }
  }, [navigate]);

  return <div></div>;
};
export default CheckIfLoggedIn;
