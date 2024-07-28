import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import { sessionizeUser } from "./helperFunctions.js";
import { SESS_NAME } from "../sessionconfig.js";
import Ban from "../schemas/userBanSchema.js";
import bcrypt from "bcrypt";

export async function login(req, res) {
  try {
    // const { emailOrUsername, password } = req.body;
    const emailOrUsername = req.body.email
      ? req.body.email
      : req.body.emailOrUsername;
    const password = req.body.password;
    let result;

    const bannedUser = { email: emailOrUsername };
    const duplicate = await Ban.findOne(bannedUser);
    if (duplicate) {
      res.send({
        banned: true,
      });
      return;
    }

    if (emailOrUsername.includes("@")) {
      result = await UserCredential.findOne({ email: emailOrUsername });
      if (!result) {
        result = await UserCredential.findOne({ username: emailOrUsername });
      }
    } else {
      result = await UserCredential.findOne({ username: emailOrUsername });
      if (!result) {
        result = await UserCredential.findOne({ email: emailOrUsername });
      }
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
    const { username, email, password, telegramHandle, year, course } =
      req.body;
    const newUserCredentials = new UserCredential({
      username,
      email,
      password,
    });
    await newUserCredentials.save();

    const newUserProfile = new UserProfile({
      profileIcon: "businessman.png",
      displayName: username,
      username,
      email,
      telegramHandle,
      course,
      year,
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
      const bannedUser = { email: req.body.email };
      const duplicate = await Ban.findOne(bannedUser);
      if (duplicate) {
        res.send({ banned: true });
        return;
      }
      res.status(200).send({ emailTaken: false });
    }
  } catch (err) {
    console.log(err);
    res.status(400).send(err);
  }
}

export async function checkUserLoggedIn(req, res) {
  try {
    if (req.session.user) {
      res.status(404).send({ loggedIn: true });
    }
  } catch (err) {
    console.log(err);
    res.status(400).send(err);
  }
}

export async function changePassword(req, res) {
  try {
    const username = req.session.user.username;
    const currPassword = req.body.currPassword;

    let result = await UserCredential.findOne({ username });

    if (result?.comparePasswords(currPassword)) {
      if (currPassword === req.body.newPassword) {
        res.send({ samePassword: true });
        return;
      }
      const salt = bcrypt.genSaltSync(10);
      const newPassword = bcrypt.hashSync(req.body.newPassword, salt);
      const newCredentials = {
        $set: {
          password: newPassword,
        },
      };
      await UserCredential.updateOne({ username }, newCredentials);
      res.send({ success: true });
    } else {
      res.status(401).send({ invalid: true });
    }
  } catch (err) {
    console.log(err);
    res.status(401).send({ errorMessage: err.message });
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
