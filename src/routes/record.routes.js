const express = require("express");
const router = express.Router();

const authenticate = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require("../controllers/record.controller");

const {
  recordIdParamSchema,
  recordQuerySchema,
  updateRecordSchema,
  createRecordSchema,
} = require("../middlewares/record.validate");

const { authorizeRoles } = require("../middlewares/authorize.middleware");

router.use(authenticate);

router.get(
  "/",
  authorizeRoles("admin", "analyst"),
  validate(recordQuerySchema),
  getAllRecords,
);
router.get(
  "/:id",
  authorizeRoles("admin", "analyst"),
  validate(recordIdParamSchema),
  getRecordById,
);

router.post(
  "/",
  authorizeRoles("admin"),
  validate(createRecordSchema),
  createRecord,
);

router.patch(
  "/:id",
  authorizeRoles("admin"),
  validate(recordIdParamSchema),
  validate(updateRecordSchema),
  updateRecord,
);

router.delete(
  "/:id",
  authorizeRoles("admin"),
  validate(recordIdParamSchema),
  deleteRecord,
);

module.exports = router;
