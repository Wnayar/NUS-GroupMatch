import express from "express";
import { login, signUp, logout } from "../controllers/authentication.js";
import { displayProfile, updateProfile } from "../controllers/userProfile.js";
import {
  createGroup,
  joinGroup,
  showMyGroups,
  showGroupsBySubject,
  leaveGroup,
  deleteGroup,
} from "../controllers/dashboard.js";

const router = express.Router();

// Login
router.post("/", login);

//SignUp
router.post("/signup", signUp);

//Logout
router.post("/logout", logout);

// User Profile
router.get("/:username", displayProfile);

router.patch("/:username/update", updateProfile);

// createGroup function (post)
router.post("/createGroup", createGroup);

// joinGroup function (patch)
router.patch("/joinGroup", joinGroup);

// showMyGroups function (get)
router.get("/showMyGroups/:member", showMyGroups);

// showGroupsBySubject (get)
router.get("/showGroupsBySubject/:subject", showGroupsBySubject);

// leaveGroup function -individual- (patch)
router.patch("/leaveGroup", leaveGroup);

// deleteGroup function -global- if members array becomes empty delete the whole group (delete)
router.delete("/deleteGroup/:groupName", deleteGroup);

export default router;
