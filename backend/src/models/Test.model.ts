import mongoose from "mongoose";

const OptionSchema = new mongoose.Schema({
  text: String,
  isCorrect: Boolean,
});

const LangSchema = new mongoose.Schema({
  question: String,
  options: [OptionSchema],
});

const TestSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    difficulty: { type: String, default: "Easy" },
    image: { type: String, default: null },

    translations: {
      en: LangSchema,
      hi: LangSchema,
      gu: LangSchema,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Test", TestSchema);