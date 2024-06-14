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
    <div class="container">
      <form onSubmit={handleSubmit}>
        <div class="row">
          <div class="col-1 gy-2">
            <Link to="..">
              <img
                src="../arrow-left.svg"
                alt="Bootstrap"
                width="32"
                height="32"
              />
            </Link>
          </div>
          <div class="col-8">
            <h1> {user.username}</h1>
          </div>
          <div class="col-3 gy-2">
            <div class="row">
              <div class="col-1 gy-1">
                <lable for="telegramHandle" class="col-form-label">
                  <img
                    src="../telegram.svg"
                    alt="Bootstrap"
                    width="25"
                    height="25"
                  />
                </lable>
              </div>
              <div class="col gx-5">
                <div class="input-group">
                  <div class="input-group-text"> @ </div>
                  <input
                    type="text"
                    id="telegramHandle"
                    name="telegramHandle"
                    value={user.telegramHandle}
                    class="form-control"
                    onChange={handleInput}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mb-3 g-2">
          <div class="col-1"></div>
          <div class="col-2">
            <input
              type="text"
              id="course"
              name="course"
              value={user.course}
              placeholder="Course"
              class="form-control"
              onChange={handleInput}
            />
          </div>
          <div class="col-1">
            <select
              class="form-select"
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
          <div class="col-6"></div>
          <div class="col-2">
            <img
              src="../envelope-fill.svg"
              alt="Bootstrap"
              width="25"
              height="25"
            />
            {user.email}
          </div>
        </div>
        <div class="row mb-3">
          <div class="col-1"></div>
          <div class="col-9">
            <textarea
              type="text"
              id="bio"
              name="bio"
              value={user.bio}
              class="form-control"
              placeholder="Bio"
              onChange={handleInput}
            />
          </div>
        </div>
        <div class="row">
          <div class="col-1"></div>
          <div class="col-1">
            <input
              type="submit"
              class="form-control btn btn-success"
              value="Save"
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default userUpdate;
