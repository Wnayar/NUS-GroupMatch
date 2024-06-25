import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../wrapper/AuthProvider";

const SignUp = () => {
  const [input, setInput] = useState({
    username: "",
    telegramHandle: "",
    yearOfStudy: "",
    course: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const auth = useAuth();

  async function handleSubmit(e) {
    try {
      e.preventDefault();

      let response = await fetch("http://localhost:5050/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });
      response = await response.json();

      if (response.success) {
        const credentials = { email: input.email, password: input.password };
        auth.loginAction(credentials);
      } else if (response.message) {
        alert(response.message);
      } else {
        throw response;
      }
    } catch (err) {
      console.error(err.message);
    }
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
        <div className="row mb-3">
          <label htmlFor="username" className="col-form-label">
            *Username:
          </label>
          <div className="col-6 col-md-3">
            <input
              id="username"
              name="username"
              type="text"
              className="form-control"
              autoComplete="off"
              onChange={handleInput}
              required
            />
          </div>
          <label htmlFor="telegramHandle" className="col-form-label">
            Telegram:
          </label>
          <div className="col-6 col-md-3">
            <div className="input-group">
              <div className="input-group-text"> @ </div>
              <input
                id="telegramHandle"
                name="telegramHandle"
                type="text"
                className="form-control"
                autoComplete="off"
                onChange={handleInput}
              />
            </div>
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="course" className="col-form-label">
            Course:
          </label>
          <div className="col-6 col-md-3">
            <input
              id="course"
              name="course"
              type="text"
              className="form-control"
              autoComplete="off"
              placeholder="eg. Data Science"
              onChange={handleInput}
            />
          </div>
          <div className="col-4 col-md-3 col-lg-3">
            <div className="input-group">
              <label className="input-group-text" htmlFor="yearOfStudy">
                Year
              </label>
              <select
                className="form-select"
                id="yearOfStudy"
                name="yearOfStudy"
                onChange={handleInput}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value=""> NA </option>
              </select>
            </div>
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="emailSignUp" className="col-form-label">
            *Email:
          </label>
          <div className="col-6 col-md-3">
            <input
              id="emailSignUp"
              name="email"
              type="email"
              className="form-control"
              autoComplete="on"
              onChange={handleInput}
              required
            />
          </div>
          <label htmlFor="passwordSignUp" className="col-form-label">
            *Password:
          </label>
          <div className="col-6 col-md-3">
            <input
              id="passwordSignUp"
              name="password"
              type="password"
              className="form-control"
              autoComplete="on"
              onChange={handleInput}
              required
            />
          </div>
        </div>
        <div className="row">
          <div className="col-3 col-md-2">
            <input
              type="submit"
              className="form-control btn btn-success"
              value="Sign Up"
            />
          </div>
          <div className="col-5 col-md-4 col-lg-2">
            <Link to="/">
              <button className="form-control btn btn-info">
                Back to Login Page
              </button>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
