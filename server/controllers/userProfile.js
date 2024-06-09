import db from "../db/connection.js";

export async function displayProfile(req, res) {
  try {
    const username = req.params.username;
    const collection = db.collection("UserProfiles");
    const query = { username: username };
    const userProfile = await collection.findOne(query);
    if (userProfile) {
      res.send({ user: userProfile });
    } else {
      res.send({ message: "User does not exist" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

export async function updateProfile(req, res) {
  try {
    const username = req.body.username;
    const newDetails = {
      $set: {
        bio: req.body.bio,
        telegramHandle: req.body.telegramHandle,
        yearOfStudy: req.body.yearOfStudy,
        course: req.body.course,
      },
    };
    console.log(newDetails);
    const collection = db.collection("UserProfiles");
    const query = { username: username };
    const result = await collection.updateOne(query, newDetails);
    res.send({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}
