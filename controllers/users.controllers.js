const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/users.model");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    return next(error);
  }
};

const getSingleUser = async (req, res, next) => {
  const { id } = req.params;

  try {
    const foundUser = await User.findById(id);

    if (!foundUser) {
      const userError = new Error("User not found");
      userError.status = 404;
      return next(userError);
    }

    return res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: foundUser,
    });
  } catch (error) {
    return next(error);
  }
};

const createUser = async (req, res, next) => {
  const { name, email, password, age, maritalStatus } = req.body;
  try {
    const duplicateUser = await User.findOne({ email });
    if (duplicateUser) {
      const userError = new Error("Email already exists");
      userError.status = 400;
      return next(userError);
    }
    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      age,
      maritalStatus,
    });

    const savedUser = await newUser.save();
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: savedUser,
    });
  } catch (error) {
    if (error.code === 11000) {
      const userError = new Error("Email already exists");
      userError.status = 400;
      return next(userError);
    }

    return next(error);
  }
};

const updateUser = async (req, res, next) => {
  const { id } = req.params;
  const body = req.body;
  const userId = req.userInfo.id;

  console.log(userId, id);

  try {
    if (userId.toString() !== id.toString()) {
      const userError = new Error("Unauthorized access");
      userError.status = 401;
      return next(userError);
    }

    const user = await User.findById(id);

    if (!user) {
      const userError = new Error("User does not exist");
      userError.status = 404;
      return next(userError);
    }

    const updatedUser = await User.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteUser = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.userInfo.id;

  console.log(userId, id);

  try {
    if (userId.toString() !== id.toString()) {
      const userError = new Error("Unauthorized access");
      userError.status = 401;
      return next(userError);
    }

    const deletedUser = await User.findByIdAndDelete(id);

    console.log(deletedUser);

    if (!deletedUser) {
      const userError = new Error("User not found");
      userError.status = 404;
      return next(userError);
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const isUser = await User.findOne({ email });

    if (!isUser) {
      const userError = new Error("Invalid credentials");
      userError.status = 401;
      return next(userError);
    }

    const isPasswordValid = bcrypt.compareSync(password, isUser.password);

    if (!isPasswordValid) {
      const userError = new Error("Invalid credential");
      userError.status = 401;
      return next(userError);
    }

    const payload = { id: isUser.id, name: isUser.name };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    res.cookie("token", token);

    return res
      .status(200)
      .json({ success: true, message: "Login successful", token });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllUsers,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
  loginUser,
};
