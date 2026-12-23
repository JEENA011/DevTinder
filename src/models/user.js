const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    // Schema of a User and Its Validations as per its Type.
    firstName: {
      type: String,
      required: true, // Made firstName as a required field.
      minLength: 4, // to fix the minimum character length of field (firstName) of Type String.
      maxLength: 40, // to fix the maximum character length of field (firstName) of Type String.
    },

    lastName: {
      type: String,
    },

    emailId: {
      type: String,
      required: true, // Made emailId as a required field.
      unique: true, // Made emailId field as a unique field, it will help to restrict the client / user from signing up with the same email id.
      lowercase: true, // to save email id field in lowerCase in DB.
      trim: true, // trims / removes the white spaces after and before the text.
      validate(value) {
        // used validator open source library (isEmail) to check the valid emailid

        if (!validator.isEmail(value)) {
          throw new Error("Invalid email Id");
        }
      },
    },

    age: {
      type: Number,
      min: 18, // Minimum age required for age field of Type Number  : 18.
    },

    gender: {
      type: String,
      validate(value) {
        // validate() used for defining custom checks , value is passed from Client.
        // By default validate() works with a insertion of a new document but doesnt work with PATCH / UPDATE Doc.
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Please add valid gender!!"); // if error throws data doesnt save othewise saves in DB.
        }
      },
    },

    password: {
      type: String,
      required: true, // Made password as a required field.
      validate(value) {
        // validator - isStrongPassword() used to check the strong or not

        if (!validator.isStrongPassword(value)) {
          throw new Error("Please enter a strong password");
        }
      },
    },

    photoUrl: {
      type: String,
      default:
        "https://cdn.pixabay.com/photo/2012/04/26/19/43/profile-42914_1280.png",
      validate(value) {
        // validator - isURL() used to check the valid photo url.

        if (!validator.isURL(value)) {
          throw new Error("Invalid photo URL");
        }
      },
    },

    skills: {
      type: [String], // To pass an Array of String.
    },

    about: {
      type: String,
      default: "this is a default about of a user.", // default value will be taken if field value is not sent from Client / Postman .
    },

    // createdAt: {  // we can create createdAt and updatedAt by ourself also, but its better if we use timestamps.
    //   type: Date,
    // },

    // updatedAt: {
    //   type: Date,
    // },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema); // Exported User Model with userSchema
