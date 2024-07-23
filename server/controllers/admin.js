import Report from "../schemas/userReportSchema.js";
import Ban from "../schemas/userBanSchema.js";
import Group from "../schemas/groupSchema.js";
import UserCredential from "../schemas/userCredentialsSchema.js";
import UserProfile from "../schemas/userProfileSchema.js";

// get, shows all reports
export async function reports(req, res) {
  try {
    const result = await Report.find();

    if (result.length === 0) {
      res.send({ _id: null });
      return;
    }
    res.send(result).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// post, add user email to banned list
export async function banUser(req, res) {
  try {
    const bannedUser = { email: req.body.email };

    const duplicate = await Ban.findOne(bannedUser);
    if (duplicate) {
      res.send({ message: "User Already Banned" });
      return;
    }
    await Ban.create(bannedUser);

    res
      .send({ success: true, message: "Successfully banned user" })
      .status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// del, report used for ignore report
export async function deleteReport(req, res) {
  try {
    const reportToDelete = {
      _id: req.params.reportId,
    };

    const target = await Report.findOne(reportToDelete);
    if (target === null) {
      res.send({ message: "report does not exist" });
      return;
    }

    await Report.findOneAndDelete(reportToDelete);
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// del all reports associated to a user, used for ban user
export async function deleteAllLinkedReports(req, res) {
  try {
    const reportToDelete = {
      _id: req.params.reportId,
    };

    const target = await Report.findOne(reportToDelete);
    if (target === null) {
      res.send({ message: "report does not exist" });
      return;
    }

    await Report.deleteMany({ userToBeReported: target.userToBeReported });

    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// del, user
export async function deleteUser(req, res) {
  try {
    // delete user from groups
    const userToDelete = {
      members: req.params.userName,
    };

    const resultOneMemeber = await Group.find({
      $and: [userToDelete, { members: { $size: 1 } }],
    });

    // if only member delete the group
    if (resultOneMemeber != null) {
      resultOneMemeber.forEach(
        async (x) => await Group.findOneAndDelete({ groupName: x.groupName }),
      );
    }

    const resultMoreMembers = await Group.find(userToDelete);

    // if more than one member in group make user leave group
    if (resultMoreMembers != null) {
      resultMoreMembers.forEach(
        async (y) =>
          await Group.updateOne(
            { groupName: y.groupName },
            { $pull: userToDelete },
          ),
      );
    }

    // delete user credentials
    await UserCredential.findOneAndDelete({
      username: req.params.userName,
    });

    // delete user profile
    await UserProfile.findOneAndDelete({
      username: req.params.userName,
    });

    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}
