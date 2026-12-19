const mongoose = require("mongoose");

// this connectDB method will connect to the given cluster or database.
const connectDB = async () => {
   await mongoose.connect(
    "mongodb+srv://manishjeena011_db_user:orOnSDuowGst4VvZ@namastenode.stiam5p.mongodb.net/DevTinder",
  );
};

module.exports = {
    connectDB,
}