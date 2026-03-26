import { Request, Response } from "express";
import Test from "../models/Test.model";

/* ---------------- ADD NEW TEST ---------------- */
export const addTest = async (req: Request, res: Response) => {
  try {
    const { category, difficulty, translations } = req.body;

    if (!translations)
      return res.status(400).json({ message: "Translations missing!" });

    const parsedTranslations = JSON.parse(translations);

    if (!parsedTranslations.en || !parsedTranslations.hi || !parsedTranslations.gu) {
      return res.status(400).json({ message: "All 3 languages required" });
    }

    const imageFile = req.file ? req.file.filename : null;

    const newTest = await Test.create({
      category,
      difficulty,
      translations: parsedTranslations,
      image: imageFile,
    });

    res.status(201).json({ message: "Test Added", test: newTest });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/* ---------------- GET TEST BY ID ---------------- */
export const getTestById = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    res.json(test);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

/* ---------------- GET ALL TESTS ---------------- */
export const getAllTests = async (_: Request, res: Response) => {
  try {
    const tests = await Test.find().sort({ createdAt: -1 });
    res.json(tests);
  } catch (error: any) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/* ---------------- UPDATE TEST ---------------- */
export const updateTest = async (req: Request, res: Response) => {
  try {
    const { category, difficulty, translations } = req.body;

    if (!translations)
      return res.status(400).json({ message: "Translations Missing!" });

    const parsedTranslations = JSON.parse(translations);

    const imageFile = req.file ? req.file.filename : null;

    const updatedData: any = {
      category,
      difficulty,
      translations: parsedTranslations,
      updatedAt: new Date(),
    };

    if (imageFile) {
      updatedData.image = imageFile;
    }

    const updatedTest = await Test.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!updatedTest) {
      return res.status(404).json({ message: "Test not found" });
    }

    res.json({ message: "Test Updated Successfully", test: updatedTest });
  } catch (error: any) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

/* ---------------- GET TEST BY CATEGORY (case-insensitive) ---------------- */
export const getTestsByCategory = async (req: Request, res: Response) => {
  try {

    const categoryParam = (req.params.category || "")
      .toLowerCase()
      .replace(/-/g, " ")
      .trim();

    const tests = await Test.find();

    const filtered = tests.filter((t: any) =>
      t.category
        ?.toLowerCase()
        .replace(/-/g, " ")
        .trim() === categoryParam
    );

    res.json({
      success: true,
      tests: filtered
    });

  } catch (error: any) {

    console.log("GET TEST BY CATEGORY ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });

  }
};


/* ---------------- DELETE TEST ---------------- */
export const deleteTest = async (req: Request, res: Response) => {
  try {
    await Test.findByIdAndDelete(req.params.id);
    res.json({ message: "Test Deleted" });
  } catch (error: any) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

/* -------- WORKER SIDE (simple questions, EN only) -------- */


export const getFormattedQuestions = async (req, res) => {
  try {

    const normalize = (str:string="") =>
      str.toLowerCase().replace(/[-_]/g," ").trim();

    const categoryParam = normalize(req.params.category);

    const tests = await Test.find();

    const filtered = tests.filter((t:any)=>
      normalize(t.category) === categoryParam
    );

    if(!filtered.length){
      return res.json({
        success:false,
        questions:[]
      });
    }

    const formatted = filtered.map((t:any)=>({
      id:t._id,
      image: t.image ? `/uploads/${t.image}` : null,
      translations:t.translations
    }));

    res.json({
      success:true,
      questions:formatted
    });

  } catch(error){

    console.log("FETCH QUESTIONS ERROR:",error);

    res.status(500).json({
      success:false,
      error:error.message
    });

  }
};

