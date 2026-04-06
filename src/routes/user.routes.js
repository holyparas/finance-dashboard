const express = require("express");
const router = express.Router();

const {
  createUser,
  getAllUsers,
  getUser,
  updateStatus,
  deleteUser,
  updateRole,
  updatePassword,
} = require("../controllers/user.controller");

const validate = require("../middlewares/validate.middleware");
const {
  createUserSchema,
  updateStatusSchema,
  userIdParamSchema,
} = require("../middlewares/user.validate");

const authenticate = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/authorize.middleware");

//Only Admin creates, updates & manages users

router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  validate(createUserSchema),
  createUser,
);

router.get("/", authenticate, authorizeRoles("admin"), getAllUsers);

router.get(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  validate(userIdParamSchema),
  getUser,
);

router.patch(
  "/:id/status",
  authenticate,
  authorizeRoles("admin"),
  validate(updateStatusSchema),
  validate(userIdParamSchema),
  updateStatus,
);

//update login details?
router.patch("/:id/role", authenticate, authorizeRoles("admin"), updateRole);

router.patch(
  "/:id/password",
  authenticate,
  authorizeRoles("admin"),
  updatePassword,
);

router.delete("/:id", authenticate, authorizeRoles("admin"), deleteUser);

module.exports = router;
