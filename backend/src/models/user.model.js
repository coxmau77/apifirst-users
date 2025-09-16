import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    role: {
      type: String,
      enum: ["user", "admin", "super"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    internalNotes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for id
userSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

// Ensure virtual fields are serialised
userSchema.set("toJSON", {
  virtuals: true,
});

const User = mongoose.model("User", userSchema, "UsuariosApiFirst");

export default User;
