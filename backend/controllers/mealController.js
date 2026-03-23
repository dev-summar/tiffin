const MealEntry = require("../models/MealEntry");
const User = require("../models/User");

const normalizeDate = (inputDate) => {
  const date = new Date(inputDate || Date.now());
  date.setHours(0, 0, 0, 0);
  return date;
};

const markMeal = async (req, res) => {
  try {
    const { customerId, date, breakfast = false, lunch = false, dinner = false } = req.body;
    if (!customerId) {
      return res.status(400).json({ message: "customerId is required" });
    }

    const customer = await User.findById(customerId);
    if (!customer || customer.role !== "customer") {
      return res.status(404).json({ message: "Customer not found" });
    }

    const normalizedDate = normalizeDate(date);
    const meal = await MealEntry.findOneAndUpdate(
      { customerId, date: normalizedDate },
      { breakfast, lunch, dinner },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.json(meal);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getMealsByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;
    if (req.user.role === "customer" && String(req.user._id) !== customerId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const meals = await MealEntry.find({ customerId }).sort({ date: -1 });
    return res.json(meals);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getMonthlySummary = async (req, res) => {
  try {
    const { customerId } = req.params;
    const { month } = req.query;

    if (req.user.role === "customer" && String(req.user._id) !== customerId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const [year, monthNum] = (month || new Date().toISOString().slice(0, 7)).split("-");
    const startDate = new Date(Number(year), Number(monthNum) - 1, 1);
    const endDate = new Date(Number(year), Number(monthNum), 1);

    const meals = await MealEntry.find({
      customerId,
      date: { $gte: startDate, $lt: endDate },
    });

    const totals = meals.reduce(
      (acc, meal) => {
        if (meal.breakfast) acc.breakfasts += 1;
        if (meal.lunch) acc.lunches += 1;
        if (meal.dinner) acc.dinners += 1;
        return acc;
      },
      { breakfasts: 0, lunches: 0, dinners: 0 }
    );

    const totalMeals = totals.breakfasts + totals.lunches + totals.dinners;
    return res.json({ ...totals, totalMeals, entries: meals.length });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { markMeal, getMealsByCustomer, getMonthlySummary };
