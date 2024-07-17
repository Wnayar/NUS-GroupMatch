import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/authentication/login.jsx";
import SignUp from "./components/authentication/signup.jsx";
import AuthProvider from "./wrapper/AuthProvider.jsx";
import Dashboard from "./components/dashboard/dashboard.jsx";
import JoinGroup from "./components/group/joingroup.jsx";
import CreateGroup from "./components/group/creategroup.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import UserProfile from "./components/userProfile/userProfile.jsx";
import UserUpdate from "./components/userProfile/userUpdate.jsx";
import User from "./components/userProfile/user.jsx";
import Admin from "./components/admin/admin.jsx";
import OtherUserProfile from "./components/userProfile/otherUserProfile.jsx";

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/joingroup" element={<JoinGroup />} />
            <Route path="/creategroup" element={<CreateGroup />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/view/:username" element={<OtherUserProfile />} />
            {/* <Route path="/user/profile" element={<User />}> */}
            <Route path="/user/profile" element={<UserProfile />} />
            {/* <Route path="update" element={<UserUpdate />} /> */}
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
