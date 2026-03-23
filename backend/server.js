const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const mealRoutes = require("./routes/mealRoutes");

dotenv.config();
connectDB();

const app = express();
const normalizeOrigin = (origin) => origin.replace(/\/$/, "");

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .map((origin) => normalizeOrigin(origin))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server tools and local requests without an Origin header.
      if (!origin || !allowedOrigins.length) {
        return callback(null, true);
      }

      const normalizedRequestOrigin = normalizeOrigin(origin);
      const isAllowed = allowedOrigins.includes(normalizedRequestOrigin);
      if (isAllowed) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (_req, res) => res.json({ message: "Tiffin API running" }));
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/meals", mealRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
