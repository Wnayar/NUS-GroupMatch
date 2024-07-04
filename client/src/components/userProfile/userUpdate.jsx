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
        `/user/${user.username}/update`,
        navigate,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        },
      );

      if (response.success) {
        alert("Successfully Updated Details");
        navigate("..", { state: { fromUserProfile: true } });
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
    <div className="container">
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-1 pt-2">
            <Link to=".." state={{ fromUserProfile: true }}>
              <img
                src="/arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </Link>
          </div>
          <div className="col-10 pt-2">
            <h1> {user.username}</h1>
          </div>
        </div>
        <div className="row">
          <div className="col-1"> </div>
          <div className="col-11">
            <img
              className="me-1"
              src="/envelope-fill.svg"
              alt="Bootstrap"
              width="25"
              height="25"
            />
            {user.email}
          </div>
        </div>
        <div className="row">
          <div className="col-1"> </div>
          <div className="col-6 col-lg-2 pt-2">
            <div className="input-group">
              <label htmlFor="telegramHandle" className="col-form-label">
                <img
                  src="/telegram.svg"
                  alt="Bootstrap"
                  width="25"
                  height="25"
                />
              </label>
              <div className="input-group-text ms-1"> @ </div>
              <input
                type="text"
                id="telegramHandle"
                name="telegramHandle"
                value={user.telegramHandle}
                placeholder="Telegram Handle"
                className="form-control"
                onChange={handleInput}
              />
            </div>
          </div>
        </div>
        <div className="row mt-2">
          <div className="col-1"></div>
          <div className="col-6 col-lg-2">
            <input
              type="text"
              id="course"
              name="course"
              value={user.course}
              placeholder="Course"
              className="form-control"
              onChange={handleInput}
            />
          </div>
          <div className="col-3 col-lg-1">
            <select
              className="form-select"
              id="yearOfStudy"
              name="yearOfStudy"
              value={user.yearOfStudy}
              onChange={handleInput}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value=""> NA </option>
            </select>
          </div>
        </div>
        <div className="row mt-2">
          <div className="col-1"></div>
          <div className="col-11">
            <textarea
              type="text"
              id="bio"
              name="bio"
              value={user.bio}
              className="form-control"
              placeholder="Introduce Yourself Here!"
              onChange={handleInput}
            />
          </div>
        </div>
        <div className="row mt-2">
          <div className="col-1"></div>
          <div className="col-3">
            <input
              type="submit"
              className="form-control btn btn-success"
              value="Save"
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default userUpdate;
