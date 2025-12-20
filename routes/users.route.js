const express = require("express");
const {
  getAllUsers,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
  loginUser,
} = require("../controllers/users.controllers.js");
const isAuthenticated = require("../middlewares/authentication.middleware.js");

const router = express.Router();

router.get("/get", getAllUsers);
router.get("/get/:id", getSingleUser);
router.post("/create", isAuthenticated, createUser);
router.put("/update/:id", isAuthenticated, updateUser);
router.delete("/delete/:id", isAuthenticated, deleteUser);
router.post("/login", loginUser);

module.exports = router;
