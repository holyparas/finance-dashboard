const dashboardService = require("../services/dashboard.service");

// SUMMARY
exports.getSummary = async (req, res, next) => {
  try {
    const data = await dashboardService.getSummary();

    res.status(200).json({ data });
  } catch (err) {
    next(err);
  }
};

// CATEGORY BREAKDOWN
exports.getCategoryBreakdown = async (req, res, next) => {
  try {
    const data = await dashboardService.getCategoryBreakdown();

    res.status(200).json({ data });
  } catch (err) {
    next(err);
  }
};

// TRENDS
exports.getTrends = async (req, res, next) => {
  try {
    const data = await dashboardService.getTrends();

    res.status(200).json({ data });
  } catch (err) {
    next(err);
  }
};

// RECENT ACTIVITY
exports.getRecentActivity = async (req, res, next) => {
  try {
    const data = await dashboardService.getRecentActivity();

    res.status(200).json({ data });
  } catch (err) {
    next(err);
  }
};
