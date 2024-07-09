import { useState } from "react";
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
    <div className="container">
      <form onSubmit={handleSubmit} className="needs-validation">
        <div className="row mb-5"></div>
        <div className="form-floating mb-3">
          <input
            id="emailLogin"
            name="email"
            type="email"
            className="form-control"
            autoComplete="on"
            placeholder="Email"
            onChange={handleInput}
            required
          />
          <label htmlFor="emailLogin"> Email </label>
        </div>
        <div className="form-floating mb-3">
          <input
            id="passwordLogin"
            name="password"
            type="password"
            className="form-control"
            autoComplete="on"
            placeholder="Password"
            onChange={handleInput}
            required
            minLength={8}
          />
          <label htmlFor="password"> Password </label>
        </div>
        <div className="row">
          <div className="col-6 col-lg-3">
            <input
              type="submit"
              className="form-control btn btn-success"
              value="Login"
            />
          </div>
          <div className="col-6 col-lg-3">
            <Link to="/signup">
              <button className="form-control btn btn-info"> Sign Up </button>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
