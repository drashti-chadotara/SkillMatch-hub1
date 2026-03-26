import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";

export default function ViewQuestion() {
  const { id } = useParams();
  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const LANG_LABELS: any = {
    en: "English",
    hi: "Hindi",
    gu: "Gujarati",
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/tests/${id}`);
        setQuestion(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // FIXED — correct conditional rendering
  if (loading)
    return <p className="text-center mt-20 text-xl font-semibold">Loading...</p>;

  if (!question)
    return (
      <div className="ml-64 p-10 text-2xl text-red-600 font-semibold">
        Question not found!
      </div>
    );

  return (
    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen bg-gray-100 p-10">
        {/* HEADER */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">View Skill Question</h1>

          <Link
            to="/admin/manage-skill-tests"
            className="px-5 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-black"
          >
            ← Back
          </Link>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* TOP BADGES */}
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
              Category: {question.category}
            </span>

            <span
              className={`px-4 py-1 rounded-full font-semibold 
              ${
                question.difficulty === "Easy"
                  ? "bg-green-100 text-green-800"
                  : question.difficulty === "Medium"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              Difficulty: {question.difficulty}
            </span>
          </div>

          {/* IMAGE */}
          {question.image && (
            <div className="mb-6">
              <img
                src={`http://localhost:5000/uploads/${question.image}`}
                className="w-60 rounded-xl shadow border"
                alt="Question"
              />
            </div>
          )}

          {/* DATES — FIXED */}
          <div className="text-gray-600 text-sm mb-6">
            <p>
              Created:{" "}
              {question.createdAt
                ? new Date(question.createdAt).toLocaleString()
                : "Not available"}
            </p>

            <p>
              Updated:{" "}
              {question.updatedAt
                ? new Date(question.updatedAt).toLocaleString()
                : "Not available"}
            </p>
          </div>

          {/* LANGUAGES */}
          {["en", "hi", "gu"].map((lang) => (
            <div
              key={lang}
              className="border rounded-xl p-5 mb-6 bg-gray-50 shadow-sm"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {LANG_LABELS[lang]}
              </h2>

              {/* QUESTION */}
              <p className="text-lg font-semibold text-gray-700 mb-3">
                {question.translations?.[lang]?.question ||
                  "No question provided"}
              </p>

              {/* OPTIONS */}
              <ul className="space-y-2">
                {question.translations?.[lang]?.options?.map(
                  (op: any, index: number) => (
                    <li
                      key={index}
                      className={`p-3 rounded-lg border ${
                        op.isCorrect
                          ? "bg-green-100 border-green-500 text-green-800 font-semibold"
                          : "bg-white border-gray-300"
                      }`}
                    >
                      <strong>{String.fromCharCode(65 + index)}.</strong>{" "}
                      {op.text}
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}