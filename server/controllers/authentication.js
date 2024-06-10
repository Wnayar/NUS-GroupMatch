import db from "../db/connection.js";
import bcrypt from "bcrypt";
import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import sessionizeUser from "./helperFunctions.js";
import { SESS_NAME } from "../sessionconfig.js";
import session from "express-session";
// export async function login(req, res) {
//   try {
//     const {email, password} = req.body;
//     const collection = db.collection("users");
//     const query = { email: email };
//     const result = await collection.findOne(query);

//     if (result) {
//       const match = await bcrypt.compare(password, result.password);
//       if (match) {
//         const userInfoCollection = db.collection("UserProfiles");
//         const userInfo = await userInfoCollection.findOne(query);
//         res.send({
//           userEmail: result.email,
//           username: userInfo.username,
//           token: "Yes",
//         });
//         return;
//       }
//     }

//     res.send({ message: "Invalid Email or Password" });
//   } catch (err) {
//     console.log(err);
//     res.status(500).send({ errorMessage: err });
//   }
// }

// export async function signUp(req, res) {
//   try {
//     const salt = await bcrypt.genSalt(10);
//     const hash = await bcrypt.hash(req.body.password, salt);
//     const newUserCredentials = {
//       email: req.body.email,
//       password: hash,
//     };
//     const userAccountCollection = db.collection("users");
//     const query = { email: newUserCredentials.email };
//     const duplicate = await userAccountCollection.findOne(query);
//     if (duplicate) {
//       res.send({ message: "User already exists" });
//       return;
//     }

//     const result = await userAccountCollection.insertOne(newUserCredentials);

//     const newUserInfo = {
//       username: req.body.username,
//       telegramHandle: req.body.telegramHandle,
//       yearOfStudy: req.body.yearOfStudy,
//       course: req.body.course,
//       email: req.body.email,
//       bio: "",
//     };
//     const userProfileCollection = db.collection("UserProfiles");
//     const userInfoResult = await userProfileCollection.insertOne(newUserInfo);
//     res.send({ success: true }).status(200);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send({ success: false, errorMessage: err });
//   }
// }

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await UserCredential.findOne({ email });

    if (user?.comparePasswords(password)) {
      const sessionUser = sessionizeUser(user);
      req.session.user = sessionUser;

      // to remove after integrating
      sessionUser.token = "Yes";
      sessionUser.userEmail = user.email;
      res.send(sessionUser);
    } else {
      res.send({ message: "Invalid Email or Password" });
    }
  } catch (err) {
    console.log(err);
    res.status(401).send(err);
  }
}

export async function signUp(req, res) {
  try {
    const { username, email, password, telegramHandle, yearOfStudy, course } =
      req.body;

    const newUserCredentials = new UserCredential({
      username: username,
      email: email,
      password: password,
    });
    console.log(newUserCredentials);
    await newUserCredentials.save();
    console.log("here2");

    const newUserProfile = new UserProfile({
      username,
      email,
      telegramHandle,
      course,
      yearOfStudy,
    });
    await newUserProfile.save();

    res.send({ success: true });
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
    res.status(422).send(err);
  }
}
