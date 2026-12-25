import mongoose from "mongoose";
import Expense from "../models/expense.js";

export async function getExpenses(req, res, next) {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    next(error);
  }
}

export async function createExpense(req, res, next) {
  try {
    const { title, price, catigory, date } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      price === undefined ||
      price === "" ||
      !Number.isFinite(Number(price))
    ) {
      return res.status(400).json({ message: "A title and valid price are required." });
    }

    const expense = await Expense.create({
      title: title.trim(),
      price: Number(price),
      catigory,
      date,
    });

    res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
}

export async function updateExpense(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }

    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!expense) return res.status(404).json({ message: "Expense not found." });
    res.json(expense);
  } catch (error) {
    next(error);
  }
}

export async function deleteExpense(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }

    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) return res.status(404).json({ message: "Expense not found." });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}