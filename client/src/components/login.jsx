import React, {useEffect, useState} from 'react';
import './login.css';
import { Link } from "react-router-dom";

const Login = () => {
    const [emailInput, updateEmail] = useState('');
    const [passwordInput, updatePassword] = useState('');

    async function handleSubmit() {
      alert('success');
      try {
        let approved = await fetch("http://localhost:5050/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({email: emailInput, password: passwordInput})
        });
        alert(approved.ok);
        approved = await approved.json();
        alert(approved.test);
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
