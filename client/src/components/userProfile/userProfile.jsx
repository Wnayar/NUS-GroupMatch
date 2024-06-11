import { React, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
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
  });
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const username = user.username;
      const res = await protectedFetch(`/${username}`, navigate);

      if (res.message) {
        alert(res.message);
      } else if (res.errorMessage) {
        throw new Error(res.errorMessage);
      } else {
        const userFromServer = res.user;
        setUser(() => ({
          username: userFromServer.username,
          bio: userFromServer.bio,
          telegramHandle: userFromServer.telegramHandle,
          yearOfStudy: userFromServer.yearOfStudy,
          course: userFromServer.course,
          email: userFromServer.email,
        }));
      }
    }

    try {
      fetchData();
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <div className="userprofile">
      Username: {user.username} <br />
      Email: {user.email} <br />
      Bio: {user.bio} <br />
      Telegram: {user.telegramHandle} <br />
      Course: {user.course}, Year {user.yearOfStudy} <br />
      <nav>
        <Link to="update" state={user}>
          Edit
        </Link>
        <Link to="/dashboard"> Back </Link>
      </nav>
    </div>
  );
};

export default UserProfile;
