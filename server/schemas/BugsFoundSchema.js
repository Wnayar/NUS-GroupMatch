import mongoose from "mongoose";

const bugsFoundSchema = new mongoose.Schema({
  userReporting: {
    type: String,
    required: true,
  },
  feedback: {
    type: String,
    required: true,
  },
});

const Bug = mongoose.model("Bug", bugsFoundSchema);
export default Bug;
