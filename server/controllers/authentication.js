import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import { sessionizeUser } from "./helperFunctions.js";
import { SESS_NAME } from "../sessionconfig.js";
import Ban from "../schemas/userBanSchema.js";

export async function login(req, res) {
  try {
    const { emailOrUsername, password } = req.body;
    let result;

    if (emailOrUsername.includes("@")) {
      result = await UserCredential.findOne({ email: emailOrUsername });
      console.log("searched by email");
      if (!result) {
        result = await UserCredential.findOne({ username: emailOrUsername });
        console.log("searched by username after email");
      }
    } else {
      result = await UserCredential.findOne({ username: emailOrUsername });
      console.log("searched by username");
      if (!result) {
        result = await UserCredential.findOne({ email: emailOrUsername });
        console.log("searched by email after username");
      }
    }
    // const user = await UserCredential.findOne({ email });

    //check if user is banned
    const bannedUser = { email: result?.email };
    const duplicate = await Ban.findOne(bannedUser);
    if (duplicate) {
      res.send({
        message: "Your account associated to this email has been banned",
      });
      return;
    }

    if (result?.comparePasswords(password)) {
      const sessionUser = sessionizeUser(result);
      req.session.user = sessionUser;

      res.send(sessionUser);
    } else {
      res.status(401).send({ invalid: true });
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
        message: "Your account associated to this email has been banned",
      });
      return;
    }

    const newUserCredentials = new UserCredential({
      username,
      email,
      password,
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
    console.log(err);
    res.status(400).send(err);
  }
}

export async function checkUsername(req, res) {
  try {
    const query = { username: req.body.username };

    const result = await UserCredential.findOne(query);

    if (result !== null) {
      res.status(400).send({ usernameTaken: true });
    } else {
      res.status(200).send({ usernameTaken: false });
    }
  } catch (err) {
    console.log(err);
    res.status(400).send(err);
  }
}

export async function checkEmail(req, res) {
  try {
    const query = { email: req.body.email };

    const result = await UserCredential.findOne(query);

    if (result !== null) {
      res.status(400).send({ emailTaken: true });
    } else {
      res.status(200).send({ emailTaken: false });
    }
  } catch (err) {
    console.log(err);
    res.status(400).send(err);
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
