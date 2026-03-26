import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import WorkerNavbar from "./WorkerNavbar";
import { Target, ArrowRight, CheckCircle } from "lucide-react";
import axios from "axios";

export default function SkillTest() {
  const navigate = useNavigate();

  const worker = JSON.parse(localStorage.getItem("workerData") || "{}");

  // ✅ FIX (array/string handle)
  const workerCategory = Array.isArray(worker?.skillCategory)
    ? worker.skillCategory[0]
    : (worker?.skillCategory || "");

  const workerId = worker?._id;

  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [language, setLanguage] = useState("en");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<{ [key: number]: number }>({});
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [testCompleted, setTestCompleted] = useState(false);

  // ✅ NEW (image preview state)
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/tests/formatted/${workerCategory}`
        );

        if (res.data.success) {
          setQuestions(res.data.questions);
        } else {
          setQuestions([]);
        }
      } catch (err) {
        console.log("Error:", err);
        setQuestions([]);
      }

      setLoading(false);
    };

    if (workerCategory) fetchQuestions();
  }, [workerCategory]);

  if (loading) return <div>Loading...</div>;

  if (!questions.length) {
    return (
      <div className="min-h-screen text-center mt-20 text-2xl font-bold">
        No Questions Found for{" "}
        <span className="capitalize">{workerCategory}</span>
      </div>
    );
  }

  const q = questions[current];

  const getQuestionText = () =>
    q?.translations?.[language]?.question || "No Question";

  const getOptions = () =>
    q?.translations?.[language]?.options?.map((o: any) => o.text) || [];

  const calculateScore = () => {
    let score = 0;

    questions.forEach((qItem, index) => {
      const correctIndex =
        qItem?.translations?.[language]?.options?.findIndex(
          (o: any) => o.isCorrect
        );

      if (selected[index] === correctIndex) {
        score++;
      }
    });

    return score;
  };

  const submitScore = async (score: number) => {
    try {
      await axios.post("http://localhost:5000/api/worker/submit-score", {
        workerId,
        score,
      });
    } catch {
      console.log("Error submitting score");
    }
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const score = calculateScore();
      setFinalScore(score);
      submitScore(score);
      setTestCompleted(true);
    }
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  /* ================= COMPLETED ================= */
  if (testCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
        <WorkerNavbar />
        <div className="max-w-2xl mx-auto py-14 text-center">
          <CheckCircle className="w-20 h-20 mx-auto text-green-600 mb-6" />
          <h2 className="text-3xl font-bold mb-2">Test Completed!</h2>
          <p className="text-xl">
            Score: {finalScore} / {questions.length}
          </p>
          <button
            onClick={() => navigate("/worker/dashboard")}
            className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  /* ================= MAIN UI ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <WorkerNavbar />

      <div className="max-w-4xl mx-auto py-8 px-4">

        {/* LANGUAGE */}
        <div className="mb-4">
          <label className="font-bold">Select Language:</label>
          <select
            className="border px-4 py-2 rounded-lg ml-3"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="gu">Gujarati</option>
          </select>
        </div>

        {/* HEADER */}
        <div className="bg-white rounded-xl p-6 shadow mb-6">
          <Link to="/worker/dashboard" className="flex items-center mb-4">
            <Target className="w-5 h-5" />
            <span className="ml-2">Back to Dashboard</span>
          </Link>

          <h1 className="text-2xl font-bold capitalize">
            {workerCategory} Skill Test
          </h1>
        </div>

        {/* QUESTION */}
        <div className="bg-white p-8 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-4">
            {getQuestionText()}
          </h2>

          {/* ✅ IMAGE SHOW */}
          {q?.image && (
            <div className="mb-4 text-center">
              <img
                src={`http://localhost:5000${q.image}`}
                className="max-h-60 mx-auto rounded-lg shadow cursor-pointer hover:scale-105 transition"
                onClick={() =>
                  setPreviewImage(`http://localhost:5000${q.image}`)
                }
              />
            </div>
          )}

          <div className="space-y-3">
            {getOptions().map((op: string, i: number) => (
              <button
                key={i}
                onClick={() =>
                  setSelected({ ...selected, [current]: i })
                }
                className={`w-full text-left p-4 rounded-xl border-2 ${
                  selected[current] === i
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300"
                }`}
              >
                {op}
              </button>
            ))}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prev}
            disabled={current === 0}
            className="px-6 py-3 bg-gray-200 rounded-xl"
          >
            Previous
          </button>

          <button
            onClick={next}
            disabled={selected[current] === undefined}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl"
          >
            {current === questions.length - 1 ? "Finish" : "Next"}
            <ArrowRight className="inline-block ml-2" />
          </button>
        </div>
      </div>

      {/* ✅ MODAL IMAGE */}
      {previewImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setPreviewImage(null)}
        >
          <button
            onClick={() => setPreviewImage(null)}
            className="absolute top-5 right-5 text-white text-3xl"
          >
            ✕
          </button>

          <img
            src={previewImage}
            className="max-h-[90%] max-w-[90%] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}