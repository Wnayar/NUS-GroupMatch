import { useContext, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

/*
This is a wrapper component that allows child components to access user login information
*/

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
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
      });

      const res = await response.json();
      if (res.user) {
        setUser(res.user);
        setToken(res.token);
        localStorage.setItem("site", res.token);
        localStorage.setItem("userEmail", res.user);
        navigate("/dashboard");
        return;
      } else if (res.wrongInput) {
        alert(res.wrongInput);
        return;
      } else {
        throw new Error(res.errorMessage);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const logOut = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("site");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ token, user, loginAction, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
