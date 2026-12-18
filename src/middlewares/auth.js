const adminAuth = (req, res, next) => {
  console.log("checking the admin authorized or not...");

  const token = "abc"; // suppose the token code
  const isAdminAuthorized = token === "abc"; // check auth logic

  if (!isAdminAuthorized) {
    res.status(401).send("Unauthorized User!!");
  } else {
    next();
  }
}

const userAuth = (req, res, next) => {
  console.log("checking the user authorized or not...");

  const token = "abcss"; // suppose the token code
  const isUserAuthorized = token === "abc"; // check auth logic

  if (!isUserAuthorized) {
    res.status(401).send("Unauthorized User!!");
  } else {
    next();
  }
}

module.exports = {
    adminAuth,
    userAuth,
}