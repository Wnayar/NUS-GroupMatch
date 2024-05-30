import React, { useEffect, useState } from "react";
import AuthProvider, { useAuth } from "../wrapper/AuthProvider";
import { Link } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const auth = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    if (input.email === "" || input.password === "") {
      alert("Please enter a Valid Input");
      return;
    }
    auth.loginAction(input);
  }

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="loginMain">
      <form onSubmit={handleSubmit}>
        <div className="emailInput">
          <input
            id="emailLogin"
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleInput}
          />
        </div>
        <div className="passwordInput">
          <input
            id="passwordLogin"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleInput}
          />
        </div>
        <div className="submit">
          <input type="submit" value="Login" />
          <Link to="/signup">SignUp</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
