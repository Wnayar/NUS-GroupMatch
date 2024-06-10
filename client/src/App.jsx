import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/authentication/login.jsx";
import SignUp from "./components/authentication/signup.jsx";
import AuthProvider from "./wrapper/AuthProvider.jsx";
import PrivateRoute from "./wrapper/PrivateRoute.jsx";
import Dashboard from "./components/dashboard/dashboard.jsx";
import JoinGroup from "./components/group/joingroup.jsx";
import CreateGroup from "./components/group/creategroup.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import UserProfile from "./components/userProfile/userProfile.jsx";
import UserUpdate from "./components/userProfile/userUpdate.jsx";
import User from "./components/userProfile/user.jsx";

const App = () => {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/joingroup"
              element={
                <PrivateRoute>
                  <JoinGroup />
                </PrivateRoute>
              }
            />
            <Route
              path="/creategroup"
              element={
                <PrivateRoute>
                  <CreateGroup />
                </PrivateRoute>
              }
            />
            {/* <Route path="/myprofile" element={<PrivateRoute><MyProfile /></PrivateRoute>}/> */}
            <Route
              path="/:username"
              element={
                <PrivateRoute>
                  <User />
                </PrivateRoute>
              }
            >
              <Route index element={<UserProfile />} />
              <Route path="update" element={<UserUpdate />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
