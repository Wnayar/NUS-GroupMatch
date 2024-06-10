import { useContext, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

/*
This is a wrapper component that allows child components to access user login information
*/

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userEmail, setUserEmail] = useState(null);
  const [username, setUsername] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("site") || "");
  const navigate = useNavigate();

  const loginAction = async (input) => {
    try {
      const response = await fetch("http://localhost:5050/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
        credentials: "include",
      });

      const res = await response.json();
      if (res.userEmail) {
        setUserEmail(res.userEmail);
        setUsername(res.username);
        setToken(res.token);
        localStorage.setItem("site", res.token);
        localStorage.setItem("userEmail", res.userEmail);
        navigate("/dashboard");
        return;
      } else if (res.message) {
        alert(res.message);
        return;
      } else {
        throw new Error(res.errorMessage);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const logOut = async () => {
    try {
      const response = await fetch("http://localhost:5050/logout", {
        method: "POST",
        credentials: "include",
        withCredentials: true,
      });
      const res = await response.json();
      if (res.success) {
        setUserEmail(null);
        setUsername(null);
        setToken("");
        localStorage.removeItem("site");
        localStorage.removeItem("userEmail");
        navigate("/");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider
      value={{ token, userEmail, username, loginAction, logOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
