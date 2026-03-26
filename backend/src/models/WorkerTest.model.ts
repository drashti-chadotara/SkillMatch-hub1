import mongoose from "mongoose";

const workerTestSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    question: { type: String, required: true },

    options: {
      type: [String],
      required: true,
      validate: (arr: string[]) => arr.length === 4,
    },

    correctAnswer: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("WorkerTest", workerTestSchema);