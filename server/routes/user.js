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
    if (result === null) {
      res.send({ wrongInput: "Invalid Email or Password" });
      return;
    }

    const match = await bcrypt.compare(req.body.password, result.password);
    // if (result?.password === req.body.password) {
    if (match) {
      res.send({ user: result.email, token: "Yes" });
      return;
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
    const newUser = {
      email: req.body.email,
      password: hash,
    };
    const collection = db.collection("users");
    const query = { email: newUser.email };
    const duplicate = await collection.findOne(query);
    if (duplicate) {
      res.send({ message: "User already exists" });
      return;
    }
    const result = await collection.insertOne(newUser);
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
});

export default router;
