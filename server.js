const dotenv = require("dotenv");
const express = require("express");
const connectDBConfig = require("./config/mongodb-config");
const userRoutes = require("./routes/users.route");

dotenv.config();
const server = express();
const PORT = process.env.PORT || 5000;

server.use(express.json());

server.use("/api/users", userRoutes);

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
