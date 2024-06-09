import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/login.jsx";
import SignUp from "./components/signup.jsx";
import AuthProvider from "./wrapper/AuthProvider.jsx";
import PrivateRoute from "./wrapper/PrivateRoute.jsx";
import Mainpage from "./components/mainpage.jsx";
import UserProfile from "./components/userProfile.jsx";
import UserUpdate from "./components/userUpdate.jsx";
import User from "./components/user.jsx";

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
                  <Mainpage />
                </PrivateRoute>
              }
            />
            <Route path="/:username" element={<User />}>
              <Route index element={<UserProfile />} />
              <Route
                path="update"
                element={
                  <PrivateRoute>
                    <UserUpdate />
                  </PrivateRoute>
                }
              />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
