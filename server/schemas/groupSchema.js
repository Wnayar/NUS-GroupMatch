import mongoose from "mongoose";

const GroupSchema = new mongoose.Schema({
  groupName: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  members: {
    type: [String],
  },
  year: {
    type: String,
    required: true,
  },
  sem: {
    type: String,
    required: true,
  },
  tutDayTime: {
    type: String,
    required: true,
  },
});

const Group = mongoose.model("Group", GroupSchema);
export default Group;
