
// -------------------------------
// ManageSkillTests.tsx (FULL FIXED FILE)
// -------------------------------

import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Target, Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminSidebar from "./AdminSidebar";

// -------------------------------
// TYPES
// -------------------------------

interface CategoryType {
  _id: string;
  name: string;
  group: string;
}

interface OptionType {
  text: string;
  isCorrect: boolean;
}

interface LangBlock {
  question: string;
  options: OptionType[];
}

type LangCode = "en" | "hi" | "gu";

type TranslationsType = Record<LangCode, LangBlock>;

interface TestType {
  _id: string;
  category: string;
  translations: TranslationsType;
  difficulty: string;
  image?: string;
}

// -------------------------------
// NORMALIZE FUNCTION
// -------------------------------

const normalize = (str: string = "") =>
  str.toLowerCase().replace(/[-_]/g, " ").trim();

// -------------------------------
// COMPONENT
// -------------------------------

export default function ManageSkillTests() {

  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [tests, setTests] = useState<TestType[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const [selectedCatForAdd, setSelectedCatForAdd] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [translations, setTranslations] = useState<TranslationsType>({
    en: {
      question: "",
      options: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false }
      ]
    },
    hi: {
      question: "",
      options: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false }
      ]
    },
    gu: {
      question: "",
      options: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false }
      ]
    }
  });

  // -------------------------------
  // FETCH DATA
  // -------------------------------

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5000/api/categories");
    setCategories(res.data);
  };

  const fetchTests = async () => {
    const res = await axios.get("http://localhost:5000/api/tests");
    setTests(res.data);
  };

  useEffect(() => {
    fetchCategories();
    fetchTests();
  }, []);

  // -------------------------------
  // FILTER TESTS
  // -------------------------------

  const filteredTests =
    selectedCategory === "all"
      ? tests
      : tests.filter(
          (t) => normalize(t.category) === normalize(selectedCategory)
        );

  // -------------------------------
  // ADD NEW TEST
  // -------------------------------

  const handleAddTest = async () => {

    if (!selectedCatForAdd) return alert("Select category!");

    if (!translations.en.question.trim())
      return alert("Enter English question!");

    const formData = new FormData();

    // SAVE CATEGORY AS SLUG
    formData.append(
      "category",
      selectedCatForAdd.toLowerCase().replace(/\s+/g, "-")
    );

    formData.append("difficulty", difficulty);
    formData.append("translations", JSON.stringify(translations));

    if (imageFile) formData.append("image", imageFile);

    try {

      await axios.post("http://localhost:5000/api/tests", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Question Added Successfully!");

      setShowAddModal(false);
      fetchTests();

    } catch (err) {

      console.error(err);
      alert("Error adding question");

    }

  };

  // -------------------------------
  // DELETE QUESTION
  // -------------------------------

  const handleDelete = async (id: string) => {

    if (!confirm("Are you sure you want to delete this question?")) return;

    try {

      await axios.delete(`http://localhost:5000/api/tests/${id}`);

      alert("Question deleted successfully!");
      fetchTests();

    } catch {

      alert("Failed to delete question");

    }

  };

  // -------------------------------
  // UI
  // -------------------------------

  return (

    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 py-10 px-6">

        <div className="max-w-7xl mx-auto">

          {/* BACK */}

          <Link
            to="/admin/dashboard"
            className="inline-flex items-center space-x-2 mb-6"
          >

            <div className="w-8 h-8 bg-white shadow rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5"/>
            </div>

            <span className="font-semibold">Back to Dashboard</span>

          </Link>

          {/* CARD */}

          <div className="bg-white rounded-2xl shadow-xl p-8">

            {/* HEADER */}

            <div className="flex justify-between items-center mb-6">

              <div>
                <h1 className="text-3xl font-bold">
                  Manage Skill Test Questions
                </h1>
                <p className="text-gray-600">
                  Create and manage multi-language questions
                </p>
              </div>

              <button
                onClick={()=>setShowAddModal(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 rounded-xl text-white"
              >
                <Plus className="w-5 h-5"/>
                Add Question
              </button>

            </div>

            {/* FILTER */}

            <select
              value={selectedCategory}
              onChange={(e)=>setSelectedCategory(e.target.value)}
              className="px-4 py-2 border rounded-lg mb-6"
            >

              <option value="all">All Categories</option>

              {categories.map(cat=>(
                <option key={cat._id} value={normalize(cat.name)}>
                  {cat.name} — {cat.group}
                </option>
              ))}

            </select>

            {/* LIST */}

            {filteredTests.length > 0 ? (

              filteredTests.map(test=>(
                <div key={test._id} className="border p-6 rounded-xl mb-4">

                  <div className="flex justify-between">

                    <div>

                      <div className="flex gap-3 mb-2">

                        <span className="bg-blue-100 px-3 py-1 rounded">
                          {test.category}
                        </span>

                        <span className="bg-green-100 px-3 py-1 rounded">
                          {test.difficulty}
                        </span>

                      </div>

                      <h2 className="font-semibold text-lg">
                        {test.translations.en.question}
                      </h2>

                    </div>

                    <div className="flex gap-2">

                      <button
                        onClick={()=>navigate(`/admin/view-question/${test._id}`)}
                        className="p-2"
                      >
                        <Eye/>
                      </button>

                      <button
                        onClick={()=>navigate(`/admin/edit-question/${test._id}`)}
                        className="p-2"
                      >
                        <Edit/>
                      </button>

                      <button
                        onClick={()=>handleDelete(test._id)}
                        className="p-2"
                      >
                        <Trash2/>
                      </button>

                    </div>

                  </div>

                </div>
              ))

            ) : (

              <p className="text-center text-gray-500">
                No tests found.
              </p>

            )}

          </div>

        </div>
            {showAddModal && (

<div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

<div className="bg-white rounded-2xl p-8 w-[700px] max-h-[90vh] overflow-y-auto">

<h2 className="text-2xl font-bold mb-6">
Add Skill Test Question
</h2>


{/* CATEGORY */}

<label className="font-semibold">Category</label>

<select
value={selectedCatForAdd}
onChange={(e)=>setSelectedCatForAdd(e.target.value)}
className="w-full border p-3 rounded-lg mb-4"
>

<option value="">Select Category</option>

{categories.map(cat=>(
<option key={cat._id} value={cat.name}>
{cat.name} — {cat.group}
</option>
))}

</select>


{/* DIFFICULTY */}

<label className="font-semibold">Difficulty</label>

<select
value={difficulty}
onChange={(e)=>setDifficulty(e.target.value)}
className="w-full border p-3 rounded-lg mb-6"
>

<option>Easy</option>
<option>Medium</option>
<option>Hard</option>

</select>


{/* ---------------- ENGLISH ---------------- */}

<h3 className="font-bold text-lg mb-2">
English Question
</h3>

<input
type="text"
placeholder="Enter English Question"
value={translations.en.question}
onChange={(e)=>
setTranslations({
...translations,
en:{...translations.en,question:e.target.value}
})
}
className="w-full border p-3 rounded-lg mb-3"
/>

{translations.en.options.map((opt,i)=>(

<div key={i} className="flex items-center gap-2 mb-2">

<input
type="radio"
name="correct-en"
checked={opt.isCorrect}
onChange={()=>{
const updated=[...translations.en.options];
updated.forEach(o=>o.isCorrect=false);
updated[i].isCorrect=true;

setTranslations({
...translations,
en:{...translations.en,options:updated}
});
}}
/>

<input
type="text"
placeholder={`Option ${i+1}`}
value={opt.text}
onChange={(e)=>{

const updated=[...translations.en.options];
updated[i].text=e.target.value;

setTranslations({
...translations,
en:{...translations.en,options:updated}
});

}}
className="flex-1 border p-2 rounded"
/>

</div>

))}


{/* ---------------- HINDI ---------------- */}

<h3 className="font-bold text-lg mt-6 mb-2">
Hindi Question
</h3>

<input
type="text"
placeholder="Enter Hindi Question"
value={translations.hi.question}
onChange={(e)=>
setTranslations({
...translations,
hi:{...translations.hi,question:e.target.value}
})
}
className="w-full border p-3 rounded-lg mb-3"
/>

{translations.hi.options.map((opt,i)=>(

<div key={i} className="flex items-center gap-2 mb-2">

<input
type="text"
placeholder={`Option ${i+1}`}
value={opt.text}
onChange={(e)=>{

const updated=[...translations.hi.options];
updated[i].text=e.target.value;

setTranslations({
...translations,
hi:{...translations.hi,options:updated}
});

}}
className="flex-1 border p-2 rounded"
/>

</div>

))}


{/* ---------------- GUJARATI ---------------- */}

<h3 className="font-bold text-lg mt-6 mb-2">
Gujarati Question
</h3>

<input
type="text"
placeholder="Enter Gujarati Question"
value={translations.gu.question}
onChange={(e)=>
setTranslations({
...translations,
gu:{...translations.gu,question:e.target.value}
})
}
className="w-full border p-3 rounded-lg mb-3"
/>

{translations.gu.options.map((opt,i)=>(

<div key={i} className="flex items-center gap-2 mb-2">

<input
type="text"
placeholder={`Option ${i+1}`}
value={opt.text}
onChange={(e)=>{

const updated=[...translations.gu.options];
updated[i].text=e.target.value;

setTranslations({
...translations,
gu:{...translations.gu,options:updated}
});

}}
className="flex-1 border p-2 rounded"
/>

</div>

))}


{/* IMAGE */}

<label className="font-semibold mt-4 block">
Question Image (optional)
</label>

<input
type="file"
onChange={(e)=>setImageFile(e.target.files?.[0] || null)}
className="mb-6"
/>


{/* BUTTONS */}

<div className="flex gap-4">

<button
onClick={handleAddTest}
className="flex-1 bg-cyan-600 text-white py-3 rounded-lg"
>
Add Question
</button>

<button
onClick={()=>setShowAddModal(false)}
className="flex-1 bg-gray-300 py-3 rounded-lg"
>
Cancel
</button>

</div>

</div>

</div>

)}
      </div>

    </>
  );
}

