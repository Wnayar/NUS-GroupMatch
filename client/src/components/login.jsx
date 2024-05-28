import React, {useEffect, useState} from 'react';
import { useAuth } from "./AuthProvider";
import { Link} from "react-router-dom";
import './login.css';

const Login = () => {
    const [emailInput, updateEmail] = useState('');
    const [passwordInput, updatePassword] = useState('');
    const auth = useAuth();

    async function handleSubmit(e) {
      e.preventDefault();
      try {
        if (emailInput !== "" && passwordInput !== "") {
          auth.loginAction(emailInput, passwordInput);
          return;
        }
        alert('Please enter Valid Input');
      } catch(err) {
        console.log(err);
        alert("Error: " + err);
      }
    }

    return (
      <div className='loginMain'>
        <form onSubmit={handleSubmit}>
          <div className='emailInput'>
            <input placeholder='Email' type="email" value={emailInput} onChange={(e) => updateEmail(e.target.value)} />
          </div>
          <div className='passwordInput'>
            <input placeholder='Password' type="password" value={passwordInput} onChange={(e) => updatePassword(e.target.value)} />
          </div>
          <div className='submit'>
            <input type="submit" value="Login" />
            <Link to="/signup">SignUp</Link>
          </div>
        </form>
      </div>
    );
};

export default Login;
