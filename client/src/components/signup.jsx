import React, { useEffect, useState } from "react";
import "./signup.css";
import { Link, useNavigate } from "react-router-dom";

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

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      if (input.email === "" || input.password === "") {
        alert("Please enter a Valid Input");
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
        navigate("/");
      } else if (response.message) {
        alert(response.message);
      } else {
        throw new Error(response.errorMessage);
      }
    } catch (err) {
      console.error(err);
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
    <div className="signupMain">
      <form onSubmit={handleSubmit}>
        <div className="usernameInput">
          <input
            id="username"
            name="username"
            type="username"
            placeholder="Username"
            onChange={handleInput}
          />
        </div>
        <div className="telegramHandleInput">
          <input
            id="telegramHandle"
            name="telegramHandle"
            type="telegramHandle"
            placeholder="Telegram Handle"
            onChange={handleInput}
          />
        </div>
        <div className="course">
          <input
            id="course"
            name="course"
            type="course"
            placeholder="Course Of Study"
            onChange={handleInput}
          />
        </div>
        <div className="yearOfStudy">
          <input
            id="yearOfStudy"
            name="yearOfStudy"
            type="yearOfStudy"
            placeholder="Year Of Study"
            onChange={handleInput}
          />
        </div>
        <div className="emailInput">
          <input
            id="emailSignUp"
            name="email"
            type="email"
            placeholder="New Email"
            onChange={handleInput}
          />
        </div>
        <div className="passwordInput">
          <input
            id="passwordSignUp"
            name="password"
            type="password"
            placeholder="New Password"
            onChange={handleInput}
          />
        </div>
        <div className="submit">
          <input type="submit" value="Sign Up" />
          <Link to="/">Back to Login Page </Link>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
