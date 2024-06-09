import express from "express";
import { login, signUp } from "../controllers/authentication.js";
import { displayProfile, updateProfile } from "../controllers/userProfile.js";

const router = express.Router();

// Login function
router.post("/", login);

//SignUp function
router.post("/signup", signUp);

// User Profile
router.get("/:username", displayProfile);

router.patch("/:username/update", updateProfile);

export default router;
