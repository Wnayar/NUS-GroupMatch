import React, { useState } from "react";
import { useAuth } from "../../wrapper/AuthProvider";
import { Link } from "react-router-dom";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const auth = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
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
    <div class="container">
      <form onSubmit={handleSubmit} class="needs-validation">
        <div class="row mb-5"></div>
        <div class="form-floating mb-3">
          <input
            id="emailLogin"
            name="email"
            type="email"
            class="form-control"
            autoComplete="on"
            placeholder="Email"
            onChange={handleInput}
            required
          />
          <label for="emailLogin"> Email </label>
        </div>
        <div class="form-floating mb-3">
          <input
            id="passwordLogin"
            name="password"
            type="password"
            class="form-control"
            autoComplete="on"
            placeholder="Password"
            onChange={handleInput}
            required
          />
          <label for="password"> Password </label>
        </div>
        <div class="row">
          <div class="col-1 offset-md-2">
            <input
              type="submit"
              class="form-control btn btn-success"
              value="Login"
            />
          </div>
          <div class="col-1">
            <Link to="/signup">
              <button class="form-control btn btn-info"> SignUp </button>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
