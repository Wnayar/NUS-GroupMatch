import { React, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import protectedFetch from "../protectedFetch";

const userUpdate = () => {
  const location = useLocation();
  const [user, setUser] = useState(location.state);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      const response = await protectedFetch(
        `/${user.username}/update`,
        navigate,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        }
      );

      if (response.success) {
        alert("Successfully Updated Details");
        navigate("..");
      } else {
        throw new Error(response.errorMessage);
      }
    } catch (err) {
      console.error(err);
    }
  }

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="profileUpdate">
      <form onSubmit={handleSubmit}>
        <div className="bio">
          <label> Bio: </label>
          <input
            type="text"
            id="bio"
            name="bio"
            value={user.bio}
            onChange={handleInput}
          />
        </div>
        <div className="telegramHandleInput">
          <label> Telegram Handle: </label>
          <input
            type="text"
            id="telegramHandle"
            name="telegramHandle"
            value={user.telegramHandle}
            onChange={handleInput}
          />
        </div>
        <div className="course">
          <label> Course: </label>
          <input
            type="text"
            id="course"
            name="course"
            value={user.course}
            onChange={handleInput}
          />
        </div>
        <div className="yearOfStudy">
          <label> Year Of Study: </label>
          <input
            type="text"
            id="yearOfStudy"
            name="yearOfStudy"
            value={user.yearOfStudy}
            onChange={handleInput}
          />
        </div>
        <div className="submit">
          <input type="submit" value="Save" />
          <Link to=".."> Cancel </Link>
        </div>
      </form>
    </div>
  );
};

export default userUpdate;
