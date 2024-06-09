import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/login.jsx";
import SignUp from "./components/signup.jsx";
import AuthProvider from "./wrapper/AuthProvider.jsx";
import PrivateRoute from "./wrapper/PrivateRoute.jsx";
import Dashboard from "./components/dashboard.jsx";
import JoinGroup from "./components/joingroup.jsx";
import CreateGroup from "./components/creategroup.jsx";
import MyProfile from "./components/myprofile.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}/>
            <Route path="/joingroup" element={<PrivateRoute><JoinGroup /></PrivateRoute>}/>
            <Route path="/creategroup" element={<PrivateRoute><CreateGroup /></PrivateRoute>}/>
            <Route path="/myprofile" element={<PrivateRoute><MyProfile /></PrivateRoute>}/>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
