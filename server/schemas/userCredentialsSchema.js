import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      validate: {
        validator: (username) => UserCredential.doesNotExist({ username }),
        message: "Username already exists",
      },
      required: true,
    },
    email: {
      type: String,
      validate: {
        validator: (email) => UserCredential.doesNotExist({ email }),
        message: "Email already exists",
      },
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

UserSchema.pre("save", function () {
  if (this.isModified("password")) {
    const salt = bcrypt.genSaltSync(10);
    this.password = bcrypt.hashSync(this.password, salt);
  }
});

UserSchema.statics.doesNotExist = async function (field) {
  return (await this.where(field).countDocuments()) === 0;
};

UserSchema.methods.comparePasswords = function (password) {
  return bcrypt.compareSync(password, this.password);
};

const UserCredential = mongoose.model("Usercredential", UserSchema);
export default UserCredential;
