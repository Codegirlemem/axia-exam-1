const dotenv = require("dotenv");
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDBConfig = require("./config/mongodb-config");
const userRoutes = require("./routes/users.route");
const errorMiddleware = require("./middlewares/error.middleware");

dotenv.config();
const server = express();
const PORT = process.env.PORT || 5000;

server.use(express.json());
server.use(cookieParser());

server.use("/api/users", userRoutes);

server.use(errorMiddleware);

const connectServer = async () => {
  try {
    await connectDBConfig();
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error.message);
    process.exit(1);
  }
};

connectServer();
