const authService = require("../services/auth.service");

exports.login = async (req, res, next) => {
  try {
    console.log("req body: ", req.body);
    const token = await authService.loginUser(
      req.body.email,
      req.body.password,
    );

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    next(err);
  }
};
