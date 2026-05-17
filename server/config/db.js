// function to connect to mongoDB on server start.

import mongoose from "mongoose";

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MOngoDB connected successfully");
  } catch (error) {
    console.log(` error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
}

export default connectDb;
