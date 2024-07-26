import Bug from "../schemas/BugsFoundSchema.js";
import GeneralImprovement from "../schemas/GeneralImprovementsSchema.js";

// create user feedback (post)
export async function feedback(req, res) {
  try {
    const userReporting = req.session.user.username;
    const typeOfFeedback = req.body.typeOfFeedback;
    const feedback = req.body.feedback.trimStart();

    // if feedback is blank spaces
    if (feedback.trim() == "") {
      res.send({ message: "Feedback cannot be blank spaces" }).status(400);
      return;
    }

    // if typeOfFeedback is General Improvements
    if (typeOfFeedback === "General Improvements") {
      const newUserGeneralImprovement = { userReporting, feedback };
      await GeneralImprovement.create(newUserGeneralImprovement);

      res
        .send({
          success: true,
          message: "Successfully reported feedback",
        })
        .status(200);
    }

    // else if typeOfFeedback is Bugs Found
    else if (typeOfFeedback === "Bugs Found") {
      const newUserBugFound = { userReporting, feedback };
      await Bug.create(newUserBugFound);
      res
        .send({
          success: true,
          message: "Successfully reported feedback",
        })
        .status(200);
    }

    // else if user used a type not specified
    else {
      res.send({ message: "Invalid type of feedback" }).status(400);
      return;
    }
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}
