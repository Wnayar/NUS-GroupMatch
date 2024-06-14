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
    <div class="container">
      <form onSubmit={handleSubmit}>
        <div class="row mb-5"></div>
        <div class="row mb-3">
          <label class="col-form-label col-2"> Email Address:</label>
          <div class="col-sm-10">
            <input
              id="emailLogin"
              name="email"
              type="email"
              class="form-control"
              autoComplete="on"
              placeholder="Email"
              onChange={handleInput}
            />
          </div>
        </div>
        <div class="row mb-2">
          <label class="col-form-label col-2"> Password: </label>
          <div class="col-sm-10">
            <input
              id="passwordLogin"
              name="password"
              type="password"
              class="form-control"
              autoComplete="on"
              placeholder="Password"
              onChange={handleInput}
            />
          </div>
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
