import express from "express";
import db from "../db/connection.js";
import bcrypt from "bcrypt";

const router = express.Router();

// Login function
router.post("/", async (req, res) => {
  try {
    const collection = db.collection("users");
    const query = { email: req.body.email };
    const result = await collection.findOne(query);

    if (result) {
      const match = await bcrypt.compare(req.body.password, result.password);
      if (match) {
        const userInfoCollection = db.collection("UserProfiles");
        const userInfo = await userInfoCollection.findOne(query);
        res.send({
          userEmail: result.email,
          username: userInfo.username,
          token: "Yes",
        });
        return;
      }
    }

    res.send({ wrongInput: "Invalid Email or Password" });
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
});

//SignUp function
router.post("/signup", async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(req.body.password, salt);
    const newUserCredentials = {
      email: req.body.email,
      password: hash,
    };
    const userAccountCollection = db.collection("users");
    const query = { email: newUserCredentials.email };
    const duplicate = await userAccountCollection.findOne(query);
    if (duplicate) {
      res.send({ message: "User already exists" });
      return;
    }

    const result = await userAccountCollection.insertOne(newUserCredentials);

    const newUserInfo = {
      username: req.body.username,
      telegramHandle: req.body.telegramHandle,
      yearOfStudy: req.body.yearOfStudy,
      course: req.body.course,
      email: req.body.email,
    };
    const userProfileCollection = db.collection("UserProfiles");
    const userInfoResult = await userProfileCollection.insertOne(newUserInfo);
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
});

router.get("/:username", async (req, res) => {
  try {
    const username = req.params.username;
    const collection = db.collection("UserProfiles");
    const query = { username: username };
    const userProfile = await collection.findOne(query);
    console.log(userProfile);
    if (userProfile) {
      res.send({ user: userProfile });
    } else {
      res.send({ message: "User does not exist" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
});

export default router;
