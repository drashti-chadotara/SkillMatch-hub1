import { Request, Response } from "express";
import WorkerTest from "../models/WorkerTest.model";

/* ===============================
      ADD NEW TEST (ADMIN)
================================ */
export const addWorkerTest = async (req: Request, res: Response) => {
  try {
    const { category, question, options, correctAnswer } = req.body;

    if (!category || !question || !options || !correctAnswer === undefined) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const test = await WorkerTest.create({
      category: category.trim().toLowerCase(),
      question,
      options,
      correctAnswer,
    });

    res.status(201).json({ success: true, test });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error adding test", error });
  }
};

/* ===============================
      GET ALL TESTS (ADMIN)
================================ */
export const getAllWorkerTests = async (req: Request, res: Response) => {
  try {
    const tests = await WorkerTest.find().sort({ createdAt: -1 });
    res.json({ success: true, tests });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching tests" });
  }
};

/* ===============================
      WORKER – GET BY CATEGORY
================================ */
export const getWorkerTestsByCategory = async (req: Request, res: Response) => {
  try {
    let { category } = req.params;
    category = category.trim().toLowerCase(); // FIX

    const tests = await WorkerTest.find({ category });

    return res.json({
      success: true,
      questions: tests.map((q) => ({
        id: q._id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching category tests",
      error,
    });
  }
};

/* ===============================
        DELETE TEST
================================ */
export const deleteWorkerTest = async (req: Request, res: Response) => {
  try {
    await WorkerTest.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Test deleted" });
  } catch {
    res.status(500).json({ success: false, message: "Error deleting test" });
  }
};