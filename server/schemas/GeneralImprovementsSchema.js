import mongoose from "mongoose";

const generalImprovementsSchema = new mongoose.Schema({
  userReporting: {
    type: String,
    required: true,
  },
  feedback: {
    type: String,
    required: true,
  },
});

const GeneralImprovement = mongoose.model(
  "GeneralImprovement",
  generalImprovementsSchema,
);
export default GeneralImprovement;
