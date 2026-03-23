const express = require("express");
const { markMeal, getMealsByCustomer, getMonthlySummary } = require("../controllers/mealController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/mark", protect, adminOnly, markMeal);
router.get("/summary/:customerId", protect, getMonthlySummary);
router.get("/:customerId", protect, getMealsByCustomer);

module.exports = router;
