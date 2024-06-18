import db from "../db/connection.js";
// import bcrypt from "bcrypt";

// createGroup function (post)
export async function createGroup (req, res) {
    try{
      const newGroup = {
        groupName: req.body.groupName,
        subject: req.body.subject.toUpperCase(),
        // members: [req.body.member]
        members: [req.session.user.username]
      };
  
      // note that the html transforms blank spaces to %20 which makes sense no url has spaces
      // this is troublesoem to deal with so just make group names with no spaces
      if (newGroup.groupName.indexOf(' ') >= 0) {
        res.send({ message: "No blank spaces allowed"});
        return;
      }
  
      const collection = db.collection("groups");
      const query = { groupName: newGroup.groupName };
      const duplicate = await collection.findOne(query);
      if (duplicate) {
        res.send({ message: "Group Name already exists"});
        return;
      }
      const result = await collection.insertOne(newGroup);
      res.send({ success: true }).status(200);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
  
  // joinGroup function (patch)
  export async function joinGroup (req, res) {
    try {
      const newMember = {members: req.session.user.username};
      const groupToJoin = {groupName: req.body.groupName};
  
      const collection = db.collection("groups");
      const query = groupToJoin;
      let result = await collection.findOne(query);
      if (result === null) {
        res.send({ wrongInput: "Group does not exist" });
        return;
      }
      result = await collection.findOne({$and: [query, newMember]});
      if (result) {
        res.send({ wrongInput: "You have already joined this group" });
        return;
      }
      result = await collection.updateOne(query, {$push: newMember});
      res.send({ success: true }).status(200);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
  
  // showMyGroups function (get)
  export async function showMyGroups(req, res) {
    try {
      // const subjectSearch = {members: req.body.member};
      // const subjectSearch = {members: req.params.member};
      const userSearch = {members: req.session.user.username};
  
      const collection = db.collection("groups");
      const query = userSearch;
      let result = await collection.find(query).toArray();
      if (result.length === 0) {
        res.send({ _id: null});
        return;
      }
      res.send(result).status(200);
      // res.status(200).json(result);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
  
  // showGroupsBySubject (get)
  export async function showGroupsBySubject(req, res) {
    try {
      // const subjectSearch = {subject: req.body.subject.toUpperCase()};
      const subjectSearch = {subject: req.params.subject.toUpperCase()};
  
  
      const collection = db.collection("groups");
      const query = subjectSearch;
      let result = await collection.find(query).toArray();
      if (result.length === 0) {
        res.send({ wrongInput: "There are no current groups for " + subjectSearch.subject});
        return;
      }
      res.status(200).json(result);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
  
  // leaveGroup function -individual- (patch)
  export async function leaveGroup(req, res) {
    try {
      const newMember = {members: req.body.member};
      const groupToLeave = {groupName: req.body.groupName};
  
      const collection = db.collection("groups");
      const query = groupToLeave;
      let result = await collection.findOne(query);
      if (result === null) {
        res.send({ success: "Failed, Group no longer exists" });
        return;
      }
      result = await collection.findOne({$and: [query, newMember]});
      if (result === null) {
        res.send({ success: "Failed, You are not a part of this group" });
        return;
      }
      result = await collection.updateOne(query, {$pull: newMember});
      res.send({ success: true }).status(200);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
  
  // deleteGroup function -global- if members array becomes empty delete the whole group (delete)
  export async function deleteGroup(req, res) {
    try{
      const groupToDelete = {
        groupName: req.params.groupName
      };
  
      const collection = db.collection("groups");
      const query = { groupName: groupToDelete.groupName};
      const target = await collection.findOne(query);
      if (target === null) {
        res.send({ message: groupToDelete.groupName + " does not exist"});
        return;
      }
      if (target.members.length != 1){
        res.send({ message:"Groups can only be deleted when there is one remaining member"});
        return;
      }
      const result = await collection.findOneAndDelete(query);
      res.send({ success: true }).status(200);
    } catch (err) {
      console.log(err);
      res.status(500).send({ errorMessage: err });
    }
  }
