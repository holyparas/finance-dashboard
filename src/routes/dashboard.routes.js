const express = require("express");
const router = express.Router();

const authenticate = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/authorize.middleware");

const {
  getSummary,
  getCategoryBreakdown,
  getTrends,
  getRecentActivity,
} = require("../controllers/dashboard.controller");

// 🔐 Allow ALL roles to view dashboard
router.use(authenticate, authorizeRoles("admin", "analyst", "viewer"));

// Summary
router.get("/summary", getSummary);

// Category breakdown
router.get("/categories", getCategoryBreakdown);

// Trends
router.get("/trends", getTrends);

// Recent activity
router.get("/recent", getRecentActivity);

module.exports = router;
