import express from "express";
import {
  login,
  signUp,
  logout,
  checkUsername,
  checkEmail,
  changePassword,
} from "../controllers/authentication.js";
import {
  reports,
  banUser,
  deleteReport,
  deleteUser,
  deleteAllLinkedReports,
} from "../controllers/admin.js";
import {
  displayOwnProfile,
  displayOtherProfile,
  updateProfile,
  reportUser,
} from "../controllers/userProfile.js";
import {
  createGroup,
  joinGroup,
  showMyGroups,
  showGroup,
  showGroupsBySubject,
  leaveGroup,
  deleteGroup,
} from "../controllers/dashboard.js";

const router = express.Router();

// Login
router.post("/", login);

//SignUp
router.post("/signup", signUp);

router.post("/checkUsername", checkUsername);

router.post("/checkEmail", checkEmail);

//Change Password
router.patch("/user/changepassword", changePassword);

//Logout
router.post("/logout", logout);

// User Profile
router.get("/view/:username", displayOtherProfile);

router.get("/user/profile", displayOwnProfile);

router.patch("/user/profile/update", updateProfile);

router.post("/reportUser", reportUser);

// Admin
router.get("/reports", reports);

router.post("/banUser", banUser);

router.delete("/deleteReport/:reportId", deleteReport);

router.delete("/deleteAllLinkedReports/:reportId", deleteReport);

router.delete("/deleteUser/:userName", deleteUser);

// createGroup function (post)
router.post("/createGroup", createGroup);

// joinGroup function (patch)
router.patch("/joinGroup", joinGroup);

// showMyGroups function (get)
router.get("/showMyGroups", showMyGroups);

// showMyGroups function (get)
router.get("/showGroup/:groupName", showGroup);

// showGroupsBySubject (get)
router.get("/showGroupsBySubject/:subject", showGroupsBySubject);

// leaveGroup function -individual- (patch)
router.patch("/leaveGroup", leaveGroup);

// deleteGroup function -global- if members array has one person left then delete instead of leave(delete)
router.delete("/deleteGroup/:groupName", deleteGroup);

export default router;
