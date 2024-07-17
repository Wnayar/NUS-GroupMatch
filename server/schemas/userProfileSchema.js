import mongoose from "mongoose";

const UserProfileSchema = new mongoose.Schema({
  profileIcon: {
    type: String,
  },
  displayName: {
    type: String,
  },
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  telegramHandle: {
    type: String,
  },
  course: {
    type: String,
  },
  yearOfStudy: {
    type: Number,
  },
  bio: {
    type: String,
  },
});

const UserProfile = mongoose.model("Userprofile", UserProfileSchema);
export default UserProfile;
