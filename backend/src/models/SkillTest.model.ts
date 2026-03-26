import mongoose from "mongoose";

const skillTestSchema = new mongoose.Schema(
  {
    category: { type: String, required: true }, // Example: Electrician, Plumber, etc.

    question: { type: String, required: true },

    options: {
      type: [String],
      required: true,
      validate: (arr: string[]) => arr.length === 4, // Always 4 options
    },

    correctAnswer: { type: Number, required: true }, // index: 0–3
  },
  { timestamps: true }
);

export default mongoose.model("SkillTest", skillTestSchema);