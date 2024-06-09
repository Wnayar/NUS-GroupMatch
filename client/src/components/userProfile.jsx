import { React, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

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

  useEffect(() => {
    async function fetchData() {
      const username = user.username;
      const res = await fetch(`http://localhost:5050/${username}`);

      const resObject = await res.json();
      const userFromServer = resObject.user;
      setUser(() => ({
        username: userFromServer.username,
        bio: userFromServer.bio,
        telegramHandle: userFromServer.telegramHandle,
        yearOfStudy: userFromServer.yearOfStudy,
        course: userFromServer.course,
        email: userFromServer.email,
      }));
      return;
    }

    fetchData();
  });

  return (
    <div className="userprofile">
      Hi, you are {user.username} <br />
      Email: {user.email} <br />
      Bio: {user.bio} <br />
      Telegram: {user.telegramHandle} <br />
      Course: {user.course}, Year: {user.yearOfStudy} <br />
      <nav>
        <Link to="update" state={user}>
          Edit
        </Link>
      </nav>
    </div>
  );
};

export default UserProfile;
