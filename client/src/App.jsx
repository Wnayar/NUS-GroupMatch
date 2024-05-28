import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './components/login.jsx';
import SignUp from './components/signup.jsx';
import User from './components/user.jsx';
import AuthProvider from "./components/AuthProvider";
import PrivateRoute from "./components/PrivateRoute.jsx";

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider> 
          <Routes>
              <Route path='/login' element={<Login/>} />
              <Route path='/signup' element={<SignUp/>} />
              <Route element={<PrivateRoute/>}>
                <Route path='/user' element={<User/>} />
              </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App
