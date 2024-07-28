import Col from "react-bootstrap/Col";
import { useState } from "react";
import Image from "react-bootstrap/Image";
import { useNavigate } from "react-router-dom";
import protectedFetch from "../protectedFetch";
import "./css/profileIcon.css";

const ProfileIcon = (props) => {
  const user = props.user;
  const setUser = props.setUser;
  const [enlarge, setEnlarge] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    try {
      const newProfileIcon = e.currentTarget.id;

      setUser((prev) => {
        return {
          ...prev,
          profileIcon: newProfileIcon,
        };
      });

      const tempUser = {
        profileIcon: newProfileIcon,
        displayName: user.displayName,
        username: user.username,
        bio: user.bio,
        telegramHandle: user.telegramHandle,
        year: user.year,
        course: user.course,
        email: user.email,
      };

      const response = await protectedFetch(`/user/profile/update`, navigate, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tempUser),
      });
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Col>
      <Image
        className="ProfileIcon"
        draggable="false"
        role="button"
        id={props.icon}
        onClick={handleSubmit}
        style={{ transform: enlarge }}
        onMouseOver={(e) => {
          setEnlarge("Scale(1.2)");
        }}
        onMouseOut={(e) => {
          setEnlarge("");
        }}
        src={`/ProfileIcons/${props.icon}`}
        fluid
      />
    </Col>
  );
};

export default ProfileIcon;
