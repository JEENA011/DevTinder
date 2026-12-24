const validator = require("validator"); // used validator library of npm for using its pre-defined methods.

const validateSignupData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;

  if (!firstName || !lastName) {  // if first name and last name not passed from req.body
    throw new Error("Name is not valid");
  } else if (!validator.isEmail(emailId)) { // if passed emailId is not valid
    throw new Error("Please enter a valid email");
  } else if (!validator.isStrongPassword(password)) { // if passed password is not a strong password
    throw new Error("Please enter a strong password");
  }
};

module.exports = {
  validateSignupData,
};
