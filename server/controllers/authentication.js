import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import { sessionizeUser } from "./helperFunctions.js";
import { SESS_NAME } from "../sessionconfig.js";
import Ban from "../schemas/userBanSchema.js";

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await UserCredential.findOne({ email });

    //check if user is banned
    const bannedUser = { email: req.body.email };
    const duplicate = await Ban.findOne(bannedUser);
    if (duplicate) {
      res.send({
        message: "You account associated to this emails has been banned",
      });
      return;
    }

    if (user?.comparePasswords(password)) {
      const sessionUser = sessionizeUser(user);
      req.session.user = sessionUser;

      res.send(sessionUser);
    } else {
      res.send({ message: "Invalid Email or Password" });
    }
  } catch (err) {
    console.log(err);
    res.status(401).send({ errorMessage: err.message });
  }
}

export async function signUp(req, res) {
  try {
    const { username, email, password, telegramHandle, yearOfStudy, course } =
      req.body;

    //check if user is banned
    const bannedUser = { email: req.body.email };
    const duplicate = await Ban.findOne(bannedUser);
    if (duplicate) {
      res.send({
        message: "You account associated to this emails has been banned",
      });
      return;
    }

    const newUserCredentials = new UserCredential({
      username: username,
      email: email,
      password: password,
    });
    await newUserCredentials.save();

    const newUserProfile = new UserProfile({
      username,
      email,
      telegramHandle,
      course,
      yearOfStudy,
      bio: "",
    });
    await newUserProfile.save();

    res.send({ success: true });
  } catch (err) {
    if (err.errors.username) {
      console.log("Username already exists");
      res.status(400).send({ message: "Username Taken" });
    } else if (err.errors.email) {
      console.log("Email already exists");
      res.status(400).send({ message: "Email already exists" });
    } else {
      console.log(err);
      res.status(400).send(err);
    }
  }
}

export async function logout(req, res) {
  try {
    const session = req.session;
    if (session) {
      await session.destroy((err) => {
        if (err) throw err;
        res.clearCookie(SESS_NAME);
        res.send({ success: true });
      });
    } else {
      throw new Error("Something went Wrong");
    }
  } catch (err) {
    console.log(err);
    res.status(422).send({ errorMessage: err.message });
  }
}
