const mongoose = require("mongoose");

const mealEntrySchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    breakfast: { type: Boolean, default: false },
    lunch: { type: Boolean, default: false },
    dinner: { type: Boolean, default: false },
  },
  { timestamps: true }
);

mealEntrySchema.index({ customerId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("MealEntry", mealEntrySchema);
