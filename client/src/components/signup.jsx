import React, {useEffect, useState} from 'react';
import './signup.css';
import { Link } from "react-router-dom";


const SignUp = () => {
    const [emailInput, updateEmail] = useState('');
    const [passwordInput, updatePassword] = useState('');

    async function handleSubmit() {
      let success = await fetch("http://localhost:5050/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({email: emailInput, password: passwordInput})
      });
      success = await success.json();
      alert(success.body);
    }

    return (
      <div className='signupMain'>
        <form onSubmit={handleSubmit}>
          <div className='emailInput'>
            <input placeholder='New Email' type="email" value={emailInput} onChange={(e) => updateEmail(e.target.value)} />
          </div>
          <div className='passwordInput'>
            <input placeholder='New Password' type="password" value={passwordInput} onChange={(e) => updatePassword(e.target.value)} />
          </div>
          <div className='submit'>
            <input type="submit" value="Sign Up" />
            <Link to="/">Back to Login Page </Link>
          </div>
        </form>
      </div>
    );
};

export default SignUp;
