import mongoose from "mongoose";

const userReportSchema = new mongoose.Schema({
  userToBeReported: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  userReporting: {
    type: String,
  },
});

const Report = mongoose.model("Report", userReportSchema);
export default Report;
