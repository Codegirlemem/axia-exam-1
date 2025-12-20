const express = require("express");
const {
  getAllUsers,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
  loginUser,
} = require("../controllers/users.controllers.js");

const router = express.Router();

router.get("/get", getAllUsers);
router.get("/get/:id", getSingleUser);
router.post("/create", createUser);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
router.post("/login", loginUser);

module.exports = router;
