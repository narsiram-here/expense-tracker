import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.use("/api/expenses", expenseRoutes);

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => console.log(`Backend listening on port ${port}`));
} catch (error) {
  console.error("Could not connect to MongoDB:", error);
  process.exit(1);
}
