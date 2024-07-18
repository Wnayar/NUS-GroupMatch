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
    const reason = req.body.reason.trimStart();
    const userReporting = req.session.user.username;

    // validate that user cannot report themselves
    if (userToBeReported === userReporting) {
      res
        .send({
          success: true,
          message: "Unable to report youself",
        })
        .status(400);
    }

    // validate that admin cannot be reported
    if (userToBeReported === process.env.ADMIN_USER) {
      res
        .send({
          success: true,
          message: "Unable to report admins",
        })
        .status(400);
    }

    const newReportOnUser = { userToBeReported, reason, userReporting };
    await Report.create(newReportOnUser);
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
