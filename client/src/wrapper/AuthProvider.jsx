import { useContext, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

/*
This is a wrapper component that allows child components to access user login information
*/

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(null);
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
      if (res.username) {
        setUsername(res.username);
        navigate("/dashboard");
        return { invalid: false, banned: false };
      } else if (res.banned) {
        return { banned: true };
      } else if (res.invalid) {
        return { invalid: true };
      } else {
        throw new Error(res.errorMessage);
      }
    } catch (err) {
      console.error(err);
      return false;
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
        setUsername(null);
        navigate("/");
      } else {
        throw new Error(res.errorMessage);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ username, loginAction, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
