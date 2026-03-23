const mongoose = require("mongoose");

const customerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    address: { type: String, default: "" },
    planType: { type: String, enum: ["monthly", "per-meal"], default: "monthly" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CustomerProfile", customerProfileSchema);
