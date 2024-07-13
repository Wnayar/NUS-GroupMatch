import Group from "../schemas/groupSchema.js";

// createGroup function (post)
export async function createGroup(req, res) {
  try {
    const newGroup = {
      groupName: req.body.groupName,
      subject: req.body.subject.toUpperCase(),
      members: [req.session.user.username],
      year: req.body.year,
      sem: req.body.semester,
      tutDayTime: req.body.tut,
    };

    // if groupName empty
    if (!newGroup.groupName) {
      res.send({ message: "GroupName cannot be empty" });
      return;
    }

    // if subject is empty
    if (!newGroup.subject) {
      res.send({ message: "Subject cannot be empty" });
      return;
    }

    // html fetch transforms blank space to %20 when parsing, which is troubelsome to deal with for get and del requests
    // showGroupsBySubject (get) is a get request which for simplicity neccesiates no spaces
    // if (newGroup.subject.indexOf(" ") >= 0) {
    //   res.send({ message: "No blank spaces allowed for subjects" });
    //   return;
    // }
    // deleteGroup (del) is a del request for simpclity dont allow blank spaces
    // if (newGroup.groupName.indexOf(" ") >= 0) {
    //   res.send({ message: "No blank spaces allowed for group Names" });
    //   return;
    // }

    // if year not selected
    if (newGroup.year == "Select Year") {
      res.send({ message: "Academic year cannot be empty" });
      return;
    }
    // if user tried to send request with modified year outside of what was specified
    if (newGroup.year != "2024-2025" && newGroup.year !== "2023-2024") {
      res.send({ message: "Invalid academic year" });
      return;
    }
    // if semester not selected
    if (newGroup.semester == "Select Semester") {
      res.send({ message: "Semester cannot be empty" });
      return;
    }

    const query = { groupName: newGroup.groupName };
    const duplicate = await Group.findOne(query);
    if (duplicate) {
      res.send({ message: "Group Name already exists" });
      return;
    }
    const result = await Group.create(newGroup);

    res
      .send({ success: true, message: "Successfully created group" })
      .status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// joinGroup function (patch)
export async function joinGroup(req, res) {
  try {
    const newMember = { members: req.session.user.username };
    const groupToJoin = { groupName: req.body.groupName };

    const query = groupToJoin;
    let result = await Group.findOne(query);
    if (result === null) {
      res.send({ wrongInput: "Group does not exist" });
      return;
    }
    result = await Group.findOne({ $and: [query, newMember] });
    if (result) {
      res.send({ wrongInput: "You have already joined this group" });
      return;
    }
    result = await Group.updateOne(query, { $push: newMember });
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// showMyGroups function (get)
export async function showMyGroups(req, res) {
  try {
    const userSearch = { members: req.session.user.username };

    const query = userSearch;
    let result = await Group.find(query);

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

// showGroupsBySubject (get)
export async function showGroupsBySubject(req, res) {
  try {
    const subjectSearch = { subject: req.params.subject.toUpperCase() };

    // if no searchInput
    if (!subjectSearch.subject) {
      res.send({ message: "Please fill in the search field" });
      return;
    }

    // if searchInput has a space in it
    if (subjectSearch.subject.indexOf(" ") >= 0) {
      res.send({ message: "Please remove any blank spaces from search input" });
      return;
    }

    const query = subjectSearch;
    let result = await Group.find({
      subject: { $regex: req.params.subject.toUpperCase() },
    });
    if (result.length === 0) {
      res.send({
        message: "There are no current groups for " + subjectSearch.subject,
      });
      return;
    }
    res.status(200).send(result);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// showGroup (get)
export async function showGroup(req, res) {
  try {
    const groupSearch = { groupName: req.params.groupName };

    // if no searchInput
    if (!groupSearch.groupName) {
      res.send({ message: "Please fill in the search field" });
      return;
    }

    // if searchInput has a space in it
    if (groupSearch.groupName.indexOf(" ") >= 0) {
      res.send({ message: "Please remove any blank spaces from search input" });
      return;
    }

    const query = groupSearch;
    let result = await Group.find({
      groupName: { $regex: req.params.groupName, $options: "i" },
    });
    if (result.length === 0) {
      res.send({
        message: "There is no group named: " + groupSearch.groupName,
      });
      return;
    }
    res.status(200).send(result);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// leaveGroup function -individual- (patch)
// secure backend by makign sure more than 1 i.e 2, onyl front end secured now
export async function leaveGroup(req, res) {
  try {
    const leaveMember = { members: req.session.user.username };
    const groupToLeave = { groupName: req.body.groupName };

    const query = groupToLeave;
    let result = await Group.findOne(query);
    if (result === null) {
      res.send({ success: "Failed, Group no longer exists" });
      return;
    }
    result = await Group.findOne({ $and: [query, leaveMember] });
    if (result === null) {
      res.send({ success: "Failed, You are not a part of this group" });
      return;
    }
    result = await Group.updateOne(query, { $pull: leaveMember });
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}

// deleteGroup function -global- if members array has one person left then delete instead of leave(delete)
export async function deleteGroup(req, res) {
  try {
    const groupToDelete = {
      groupName: req.params.groupName,
    };

    const query = { groupName: groupToDelete.groupName };
    const target = await Group.findOne(query);
    if (target === null) {
      res.send({ message: groupToDelete.groupName + " does not exist" });
      return;
    }
    if (target.members.length != 1) {
      res.send({
        message:
          "Groups can only be deleted when there is one remaining member",
      });
      return;
    }
    const result = await Group.findOneAndDelete(query);
    res.send({ success: true }).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}
