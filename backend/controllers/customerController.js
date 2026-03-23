const bcrypt = require("bcryptjs");
const User = require("../models/User");
const CustomerProfile = require("../models/CustomerProfile");
const MealEntry = require("../models/MealEntry");

const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" }).select("-password").lean();
    const ids = customers.map((c) => c._id);

    const profiles = await CustomerProfile.find({ userId: { $in: ids } }).lean();
    const profileMap = new Map(profiles.map((p) => [String(p.userId), p]));

    const selectedDate = req.query.date ? new Date(req.query.date) : new Date();
    selectedDate.setHours(0, 0, 0, 0);
    const nextDay = new Date(selectedDate);
    nextDay.setDate(selectedDate.getDate() + 1);

    const dayMeals = await MealEntry.find({
      customerId: { $in: ids },
      date: { $gte: selectedDate, $lt: nextDay },
    }).lean();
    const mealMap = new Map(dayMeals.map((m) => [String(m.customerId), m]));

    return res.json(
      customers.map((customer) => ({
        ...customer,
        profile: profileMap.get(String(customer._id)) || null,
        todayMeal: mealMap.get(String(customer._id)) || {
          breakfast: false,
          lunch: false,
          dinner: false,
        },
      }))
    );
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const addCustomer = async (req, res) => {
  try {
    const { name, phone, password, address = "", planType = "monthly" } = req.body;
    if (!name || !phone || !password) {
      return res.status(400).json({ message: "name, phone, and password are required" });
    }

    const existing = await User.findOne({ phone });
    if (existing) {
      return res.status(409).json({ message: "Phone already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      phone,
      password: hashedPassword,
      role: "customer",
    });

    const profile = await CustomerProfile.create({
      userId: user._id,
      address,
      planType,
    });

    return res.status(201).json({
      ...user.toObject(),
      password: undefined,
      profile,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, address, planType, password } = req.body;

    const user = await User.findById(id);
    if (!user || user.role !== "customer") {
      return res.status(404).json({ message: "Customer not found" });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (password) user.password = await bcrypt.hash(password, 10);
    await user.save();

    const profile = await CustomerProfile.findOneAndUpdate(
      { userId: id },
      { address, planType },
      { new: true, upsert: true }
    );

    return res.json({
      ...user.toObject(),
      password: undefined,
      profile,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    await Promise.all([
      User.deleteOne({ _id: id, role: "customer" }),
      CustomerProfile.deleteOne({ userId: id }),
      MealEntry.deleteMany({ customerId: id }),
    ]);
    return res.json({ message: "Customer deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getCustomers, addCustomer, updateCustomer, deleteCustomer };
