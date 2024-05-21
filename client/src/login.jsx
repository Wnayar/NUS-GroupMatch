import React from 'react';

export default class Login extends React.Component {

  render() {
    return (
      <div id='login'>
        <form>
          <label for="email"> Email </label>
          <input type="text" id="email" name="email"> </input><br></br>
          <label for="password"> Password </label>
          <input type="text" id="password" name="password"> </input><br></br>
          <input type="submit" value="Login"></input>
          <input type="submit" value="Sign Up"></input>
        </form>
      </div>
    );
  }
}

