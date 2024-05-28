import express from "express";
import db from "../db/connection.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const collection = db.collection("users");
        const query = {email: req.body.email};
        const result = await collection.findOne(query);
        res.send({user: 'Tom', token: "Yes", message: "User does not exist"});
        console.log('success');
    } catch(err) {
        console.log(err);
    }
});

router.post("/signup", async (req, res) => {
    try {
        let newUser = {
        email: req.body.email,
        password: req.body.password,
        };
        let collection = db.collection("users");
        let result = await collection.insertOne(newUser);
        res.send("Successfully Signed Up").status(200);
    } catch(err) {
        console.error(err);
        res.status(500).send("Error signing up, try again");
    }
})

export default router;