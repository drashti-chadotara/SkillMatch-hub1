import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

type LangCode = "en" | "hi" | "gu";

interface OptionType {
  text: string;
  isCorrect: boolean;
}

interface LangBlock {
  question: string;
  options: OptionType[];
}

interface TestType {
  _id: string;
  category: string;
  difficulty: string;
  image?: string;
  translations: Record<LangCode, LangBlock>;
}

interface CategoryType {
  _id: string;
  name: string;
  group: string;
}

export default function EditQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [test, setTest] = useState<TestType | null>(null);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [translations, setTranslations] = useState<
    Record<LangCode, LangBlock>
  >({
    en: { question: "", options: [] },
    hi: { question: "", options: [] },
    gu: { question: "", options: [] }
  });

  // -----------------------------
  // FETCH QUESTION + CATEGORIES
  // -----------------------------
  useEffect(() => {
    const loadData = async () => {
      try {
        const categoryRes = await axios.get("http://localhost:5000/api/categories");
        setCategories(categoryRes.data);

        const res = await axios.get(`http://localhost:5000/api/tests/${id}`);
        const data = res.data;

        setTest(data);
        setCategory(data.category);
        setDifficulty(data.difficulty);

        setTranslations({
          en: data.translations?.en,
          hi: data.translations?.hi,
          gu: data.translations?.gu
        });

      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    loadData();
  }, [id]);

  if (loading) {
    return <div className="ml-64 p-10 text-xl font-semibold">Loading...</div>;
  }

  if (!test) {
    return <div className="ml-64 p-10 text-xl text-red-600">Question Not Found!</div>;
  }

  // -----------------------------
  // UPDATE
  // -----------------------------
  const handleUpdate = async () => {
    const formData = new FormData();

    formData.append("category", category);
    formData.append("difficulty", difficulty);
    formData.append("translations", JSON.stringify(translations));

    if (imageFile) formData.append("image", imageFile);

    try {
      await axios.put(`http://localhost:5000/api/tests/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Question Updated Successfully!");
      navigate("/admin/manage-skill-tests");
    } catch (err) {
      console.error(err);
      alert("Error Updating Question");
    }
  };

  // UI START -----------------------------------------------------
  return (
    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen bg-gray-50 p-10">
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Edit Skill Question</h1>
            <Link
              to="/admin/manage-skill-tests"
              className="px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-black"
            >
              ← Back
            </Link>
          </div>

          {/* CATEGORY */}
          <label className="font-semibold">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border p-3 rounded-lg mb-5"
          >
            {categories.map((c) => (
              <option key={c._id} value={c.name}>
                {c.name} — {c.group}
              </option>
            ))}
          </select>

          {/* LANGUAGE BLOCKS */}
          {(["en", "hi", "gu"] as LangCode[]).map((lang) => (
            <div key={lang} className="border rounded-xl p-5 mb-6 bg-gray-50 shadow-sm">

              <h2 className="text-xl font-bold mb-3">
                {lang === "en" ? "English" : lang === "hi" ? "Hindi" : "Gujarati"}
              </h2>

              {/* Question */}
              <textarea
                value={translations[lang].question}
                onChange={(e) =>
                  setTranslations({
                    ...translations,
                    [lang]: {
                      ...translations[lang],
                      question: e.target.value
                    }
                  })
                }
                className="w-full border p-3 rounded-lg mb-3"
              />

              {/* Options */}
              {translations[lang].options.map((op, index) => (
                <div key={index} className="flex items-center gap-3 mb-3">
                  <span className="font-bold">{String.fromCharCode(65 + index)}.</span>

                  <input
                    className="flex-1 border p-2 rounded-lg"
                    value={op.text}
                    onChange={(e) => {
                      const updated = [...translations[lang].options];
                      updated[index].text = e.target.value;
                      setTranslations({
                        ...translations,
                        [lang]: { ...translations[lang], options: updated }
                      });
                    }}
                  />

                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={op.isCorrect}
                      onChange={(e) => {
                        const updated = [...translations[lang].options];
                        updated[index].isCorrect = e.target.checked;

                        setTranslations({
                          ...translations,
                          [lang]: { ...translations[lang], options: updated }
                        });
                      }}
                    />
                    Correct
                  </label>
                </div>
              ))}
            </div>
          ))}

          {/* Difficulty */}
          <label className="font-semibold">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border p-3 rounded-lg mb-5"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Existing Image Preview */}
          {test.image && (
            <div className="mb-4">
              <p className="font-semibold">Current Image</p>
              <img
                src={`http://localhost:5000/uploads/${test.image}`}
                className="w-40 rounded-lg border shadow"
              />
            </div>
          )}

          {/* Upload New Image */}
          <label className="font-semibold">Replace Image</label>
          <input
            type="file"
            className="border p-3 rounded-lg w-full mb-6"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />

          {/* SAVE BUTTON */}
          <button
            onClick={handleUpdate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow text-lg font-semibold"
          >
            Update Question
          </button>

        </div>
      </div>
    </>
  );
}