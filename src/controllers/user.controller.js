const userService = require("../services/user.service");

exports.createUser = async (req, res, next) => {
  try {
    const userData = req.body;

    const user = await userService.createUser(userData);

    res.status(201).json({
      message: "User created succesfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getUsers();

    res.status(200).json({
      message: "Users retrieved succesfully",
      data: users,
    });
  } catch (err) {
    next(err);
  }
};

exports.getUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await userService.getUser(id);

    res.status(200).json({
      message: "User retrieved succesfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const { status } = req.body;

    const updatedUser = await userService.updateStatus(userId, status);

    res.status(200).json({
      message: "User status updated",
      data: updatedUser,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const userId = req.params.userId;

    await userService.deleteUser(userId);

    res.status(200).json({
      message: "User deleted",
    });
  } catch (error) {
    next(error);
  }
};

exports.updateRole = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { role } = req.body;

    const user = await userService.updateRole(id, role);

    res.status(200).json({
      message: "User role updated",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

exports.updatePassword = async (req, res, next) => {
  try {
    const newPassword = req.body.password;
    const { id } = req.params;

    const user = await userService.updatePassword(id, newPassword);
    res.status(200).json({
      message: "User password updated",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
