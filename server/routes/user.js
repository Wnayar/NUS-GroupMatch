import express from "express";
import db from "../db/connection.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const collection = db.collection("users");
        const query = {email: req.body.email};
        const result = await collection.findOne(query);
        if (result?.password === req.body.password) {
            res.send({user: result.email, token: "Yes"});
            return;
        }
        res.send({wrongInput: "Invalid Email or Password"});
    } catch(err) {
        console.log(err);
        res.status(500).send({errorMessage: err});
    }
});

router.post("/signup", async (req, res) => {
    try {
        const newUser = {
        email: req.body.email,
        password: req.body.password,
        };
        const collection = db.collection("users");
        const query = {email: newUser.email};
        const duplicate = await collection.findOne(query);
        if (duplicate) {
            res.send({message: "User already exists"});
            return;
        }
        const result = await collection.insertOne(newUser);
        res.send({success: true}).status(200);
    } catch(err) {
        console.log(err);
        res.status(500).send({errorMessage: err});
    }
})

export default router;