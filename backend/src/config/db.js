import mongoose from "mongoose";
import ENV from "./env.js";

const connectDB = async() => {
  try {
    const connect = await mongoose.connect(ENV.MONGO_URI);
    console.info(connect.connection.host);
  } catch (error) {
    console.error(`Error in connecting to MONGO_DB: ${error.message}`);
    process.exit(1);
  }
}

export default connectDB;