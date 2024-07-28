import express from "express";
import {
  login,
  signUp,
  logout,
  checkUsername,
  checkEmail,
  changePassword,
  checkUserLoggedIn,
} from "../controllers/authentication.js";
import {
  reports,
  banUser,
  deleteReport,
  deleteUser,
  deleteAllLinkedReports,
  generalImprovements,
  deleteGeneralImprovement,
  bugs,
  deleteBug,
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
  findMembersDisplayNames,
} from "../controllers/dashboard.js";
import { feedback } from "../controllers/userFeedback.js";

const router = express.Router();

router.get("/user/checkLoggedIn", checkUserLoggedIn);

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

// Feedback
router.post("/feedback", feedback);

// Admin
router.get("/reports", reports);

router.get("/bugs", bugs);

router.get("/generalImprovements", generalImprovements);

router.post("/banUser", banUser);

router.delete("/deleteReport/:reportId", deleteReport);

router.delete("/deleteAllLinkedReports/:reportId", deleteAllLinkedReports);

router.delete("/deleteUser/:userName", deleteUser);

router.delete("/deleteGeneralImprovement/:reportId", deleteGeneralImprovement);

router.delete("/deleteBug/:reportId", deleteBug);

// Groups
router.post("/group/findMembers", findMembersDisplayNames);

router.get("/showMyGroups", showMyGroups);

router.get("/showGroup/:groupName", showGroup);

router.get("/showGroupsBySubject/:subject", showGroupsBySubject);

router.patch("/joinGroup", joinGroup);

router.patch("/leaveGroup", leaveGroup);

router.post("/createGroup", createGroup);

router.delete("/deleteGroup/:groupName", deleteGroup);

export default router;
