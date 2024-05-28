import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './components/login.jsx';
import SignUp from './components/signup.jsx';
import AuthProvider from "./components/AuthProvider";
import PrivateRoute from "./components/PrivateRoute.jsx";
import Mainpage from './components/mainpage.jsx';

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider> 
          <Routes>
              <Route path='/' element={<Login/>} />
              <Route path='/signup' element={<SignUp/>} />
              <Route element={<PrivateRoute/>}>
                <Route path='/user' element={<Mainpage/>} />
              </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App
