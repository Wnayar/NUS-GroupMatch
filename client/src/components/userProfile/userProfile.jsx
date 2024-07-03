import { React, useEffect, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import protectedFetch from "../protectedFetch";

const UserProfile = () => {
  const params = useParams();
  const [user, setUser] = useState({
    username: params.username,
    bio: "",
    telegramHandle: "",
    yearOfStudy: "",
    course: "",
    email: "",
    owner: false,
  });
  const navigate = useNavigate();
  const location = useLocation();
  const [previousPage, setPreviousPage] = useState(location.state);

  useEffect(() => {
    async function fetchData() {
      const username = user.username;
      const res = await protectedFetch(`/user/${username}`, navigate);

      if (res.message) {
        alert(res.message);
      } else if (res.errorMessage) {
        throw new Error(res.errorMessage);
      } else {
        const userFromServer = res.user;
        if (userFromServer.username === res.viewer) {
          setUser(() => ({
            username: userFromServer.username,
            bio: userFromServer.bio,
            telegramHandle: userFromServer.telegramHandle,
            yearOfStudy: userFromServer.yearOfStudy,
            course: userFromServer.course,
            email: userFromServer.email,
            owner: true,
          }));
        } else {
          setUser(() => ({
            username: userFromServer.username,
            bio: userFromServer.bio,
            telegramHandle: userFromServer.telegramHandle,
            yearOfStudy: userFromServer.yearOfStudy,
            course: userFromServer.course,
            email: userFromServer.email,
            owner: false,
          }));
        }
      }
    }

    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="col-1 gy-2">
          {(previousPage && (
            <Link to="/dashboard">
              <img
                src="/arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </Link>
          )) || (
            <button
              onClick={() => navigate(-1)}
              style={{ border: "none", background: "transparent" }}
            >
              <img
                src="/arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </button>
          )}
        </div>
        <div className="col-7 col-md-9">
          <div className="row">
            <div className="col-1">
              {user.owner && (
                <Link to="update" state={user}>
                  <img
                    src="/pencil-fill.svg"
                    alt="Bootstrap"
                    width="20"
                    height="20"
                  />
                </Link>
              )}
            </div>
            <div className="col-3 ">
              <h1> {user.username}</h1>
            </div>
          </div>
        </div>
        <div className="col-2 gy-2">
          <img src="/telegram.svg" alt="Bootstrap" width="25" height="25" /> @
          {user.telegramHandle}
        </div>
      </div>
      <div className="row mb-2">
        <div className="col-2"></div>
        <div className="col-6 col-md-8">
          Course: {user.course}, Year {user.yearOfStudy}
        </div>
        <div className="col-2 col-md-2">
          <img
            src="/envelope-fill.svg"
            alt="Bootstrap"
            width="25"
            height="25"
          />
          {" " + user.email}
        </div>
      </div>
      <div className="row">
        <div className="col-2"></div>
        <div className="col-9">Bio: {user.bio}</div>
      </div>
    </div>
  );
};

export default UserProfile;
