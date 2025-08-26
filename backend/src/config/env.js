import "dotenv/config";

const ENV = {
  PORT: process.env.PORT || 5030,
  MONGO_URI: process.env.MONGO_URI || "Did't get the URI",
  NODE_ENV: process.env.NODE_ENV || "development",
}

export default ENV;