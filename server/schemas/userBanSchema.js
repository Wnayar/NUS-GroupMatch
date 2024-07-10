import mongoose from "mongoose";

const userBanSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
});

const Ban = mongoose.model("Ban", userBanSchema);
export default Ban;
