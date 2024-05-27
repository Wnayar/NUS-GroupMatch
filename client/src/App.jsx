import { Route, Routes } from 'react-router-dom';
import Login from './components/login.jsx';
import SignUp from './components/signup.jsx';
import User from './components/user.jsx';

const App = () => {
  return (
    <div className="App">
      <Routes>
          <Route path='/' element={<Login/>} />
          <Route path='/signup' element={<SignUp/>} />
          <Route path='/user' element={<User/>} />
      </Routes>
    </div>
  );
};

export default App
