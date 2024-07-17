import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";
import Report from "../schemas/userReportSchema.js";

export async function displayOwnProfile(req, res) {
  try {
    let username = req.session.user.username;
    const userProfile = await UserProfile.findOne({ username });
    if (userProfile) {
      res.send({ user: userProfile, viewer: req.session.user.username });
    } else {
      res.status(404).send({ message: "User does not exist" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err.message });
  }
}

export async function displayOtherProfile(req, res) {
  try {
    let username = req.params.username;
    const userProfile = await UserProfile.findOne({ username });
    if (userProfile) {
      res.send({ user: userProfile, viewer: req.session.user.username });
    } else {
      res.status(404).send({ message: "User does not exist" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err.message });
  }
}

export async function updateProfile(req, res) {
  try {
    const username = req.body.username;
    const newDetails = {
      $set: {
        profileIcon: req.body.profileIcon,
        displayName: req.body.displayName,
        bio: req.body.bio,
        telegramHandle: req.body.telegramHandle,
        yearOfStudy: req.body.year,
        course: req.body.course,
        email: req.body.email,
      },
    };

    const newCredentials = {
      $set: {
        email: req.body.email,
      },
    };
    const result = await UserProfile.updateOne({ username }, newDetails);
    const credentialsResult = await UserCredential.updateOne(
      { username },
      newCredentials,
    );
    res.send({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err.message });
  }
}

export async function reportUser(req, res) {
  try {
    const userToBeReported = req.body.userToBeReported;
    const reason = req.body.reason;
    const userReporting = req.session.user.username;

    const newReportOnUser = { userToBeReported, reason, userReporting };
    const result = await Report.create(newReportOnUser);
    res
      .send({
        success: true,
        message: "Successfully reported " + userToBeReported,
      })
      .status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err.message });
  }
}
