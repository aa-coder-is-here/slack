import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import ENV from "./config/env.js";

const app = express();
dotenv.config({ quiet: true });

const PORT = ENV.PORT;
const startServer = async() => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.info(
        `Server is listening at the address: http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(`Error in starting server: ${error.message}`);
    process.exit(1);
  }
}

startServer();