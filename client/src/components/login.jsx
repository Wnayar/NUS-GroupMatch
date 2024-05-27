import React, {useEffect, useState} from 'react';
import './login.css';

const Login = () => {
    const [emailInput, updateEmail] = useState('');
    const [passwordInput, updatePassword] = useState('');

    const handleSubmit = () => {
      alert(emailInput);
    };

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
            <input type="submit" value="Sign Up" />
          </div>
        </form>
      </div>
    );
};

export default Login;
