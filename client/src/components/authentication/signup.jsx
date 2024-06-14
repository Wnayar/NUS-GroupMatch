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
      if (
        input.email === "" ||
        input.password === "" ||
        input.username === ""
      ) {
        alert("Some Required fields are empty");
        return;
      }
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
    <div class="container">
      <form onSubmit={handleSubmit}>
        <div class="row mb-5"></div>
        <div class="row mb-3">
          <label for="username" class="col-form-label col-1">
            *Username:
          </label>
          <div class="col-2">
            <input
              id="username"
              name="username"
              type="text"
              class="form-control"
              autoComplete="off"
              onChange={handleInput}
            />
          </div>
          <label for="telegramHandle" class="col-form-label col-1">
            Telegram:
          </label>
          <div class="col-3">
            <div class="input-group">
              <div class="input-group-text"> @ </div>
              <input
                id="telegramHandle"
                name="telegramHandle"
                type="text"
                class="form-control"
                autoComplete="off"
                onChange={handleInput}
              />
            </div>
          </div>
        </div>
        <div class="row mb-3">
          <label for="course" class="col-form-label col-1">
            Course:
          </label>
          <div class="col-2">
            <input
              id="course"
              name="course"
              type="text"
              class="form-control"
              autoComplete="off"
              placeholder="eg. Data Science"
              onChange={handleInput}
            />
          </div>
          <div class="col-2">
            <div class="input-group">
              <label class="input-group-text" for="yearOfStudy">
                Year
              </label>
              <select
                class="form-select"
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
        <div class="row mb-3">
          <label for="emailSignUp" class="col-form-label col-1">
            *Email:
          </label>
          <div class="col-2">
            <input
              id="emailSignUp"
              name="email"
              type="email"
              class="form-control"
              autoComplete="on"
              onChange={handleInput}
            />
          </div>
          <label for="passwordSignUp" class="col-form-label col-1">
            *Password:
          </label>
          <div class="col-2">
            <input
              id="passwordSignUp"
              name="password"
              type="password"
              class="form-control"
              autoComplete="on"
              onChange={handleInput}
            />
          </div>
        </div>
        <div class="row">
          <div class="col-2">
            <input
              type="submit"
              class="form-control btn btn-success"
              value="Sign Up"
            />
          </div>
          <div class="col-2">
            <Link to="/">
              <button class="form-control btn btn-info">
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
