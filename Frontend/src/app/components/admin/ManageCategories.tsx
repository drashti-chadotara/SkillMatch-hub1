import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Target, Plus, Trash2 } from "lucide-react";
import AdminSidebar from "./AdminSidebar";

/* ================= TYPES ================= */

interface CategoryType {
  _id: string;
  name: string;
  group: string;
}

interface WorkerType {
  _id: string;
  fullName: string;
}

interface JobType {
  _id: string;
  jobTitle: string;
}

interface UsageDataType {
  totalWorkers: number;
  totalJobs: number;
  workers: WorkerType[];
  jobs: JobType[];
}

/* ================= COMPONENT ================= */

export default function ManageCategories() {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [group, setGroup] = useState("");
  const [customGroup, setCustomGroup] = useState("");

  // ✅ FIXED TYPES
  const [usageData, setUsageData] = useState<UsageDataType | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);

  const groups = [
    "Men Work",
    "Women Work",
    "Local Services",
    "Home Services",
    "Digital Services",
    "Education & Training",
    "Business Services",
    "Other",
  ];

  /* ================= FETCH ================= */

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5000/api/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ================= ADD ================= */

  const handleAdd = async () => {
    if (!newCategory.trim()) return alert("Enter category name!");

    const finalGroup = group === "Other" ? customGroup : group;

    if (!finalGroup) return alert("Select a group OR enter custom group");

    await axios.post("http://localhost:5000/api/categories", {
      name: newCategory,
      group: finalGroup,
    });

    setShowAddModal(false);
    setNewCategory("");
    setGroup("");
    setCustomGroup("");
    fetchCategories();
  };

  /* ================= DELETE FLOW ================= */

  const handleDeleteClick = async (cat: CategoryType) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/categories/${cat._id}/usage`
      );

      setUsageData(res.data);
      setSelectedCategory(cat);
      setShowDeleteModal(true);
    } catch (err) {
      alert("Error fetching usage");
    }
  };

  const confirmDelete = async () => {
    if (!selectedCategory) return;

    await axios.delete(
      `http://localhost:5000/api/categories/${selectedCategory._id}`
    );

    setShowDeleteModal(false);
    fetchCategories();
  };

  /* ================= UI HELPERS ================= */

  const getBadgeClass = (group?: string) => {
    if (!group || typeof group !== "string")
      return "bg-gray-200 text-gray-700";

    if (group.includes("Men")) return "bg-blue-100 text-blue-700";
    if (group.includes("Women")) return "bg-pink-100 text-pink-700";
    if (group.includes("Digital")) return "bg-purple-100 text-purple-700";
    if (group.includes("Local")) return "bg-orange-100 text-orange-700";
    if (group.includes("Home")) return "bg-green-100 text-green-700";
    if (group.includes("Education")) return "bg-yellow-100 text-yellow-700";

    return "bg-gray-200 text-gray-700";
  };

  /* ================= UI ================= */

  return (
    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 p-8">
        <div className="max-w-6xl mx-auto">

          {/* BACK */}
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
          >
            <div className="w-8 h-8 bg-white shadow rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <span className="font-semibold">Back to Dashboard</span>
          </Link>

          {/* MAIN */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">

            <div className="flex justify-between mb-6">
              <h1 className="text-3xl font-bold">Skill Categories</h1>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl"
              >
                <Plus className="w-5 h-5" />
                <span>Add Category</span>
              </button>
            </div>

            {/* CATEGORY LIST */}
            <div className="grid md:grid-cols-2 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="p-6 border rounded-xl bg-gray-50 hover:border-cyan-500 transition"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold">{cat.name}</h3>

                    <button
                      onClick={() => handleDeleteClick(cat)}
                      className="p-2 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>

                  <div className="mt-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeClass(
                        cat.group
                      )}`}
                    >
                      {cat.group}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ADD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Add Category</h2>

            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg mb-4"
              placeholder="Category name"
            />

            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg mb-4"
            >
              <option value="">Select Group</option>
              {groups.map((g, i) => (
                <option key={i} value={g}>{g}</option>
              ))}
            </select>

            {group === "Other" && (
              <input
                type="text"
                value={customGroup}
                onChange={(e) => setCustomGroup(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg mb-6"
                placeholder="Custom group"
              />
            )}

            <div className="flex space-x-3">
              <button
                onClick={handleAdd}
                className="flex-1 bg-cyan-500 text-white py-3 rounded-lg"
              >
                Add
              </button>

              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-3 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg">

            <h2 className="text-xl font-bold mb-4">
              Before Deleting "{selectedCategory?.name}"
            </h2>

            <p className="text-gray-600 mb-3">
              ⚠️ This category is used in:
            </p>

          <div className="mb-4 font-medium">
  👷 Workers: {usageData?.totalWorkers} <br />
  💼 Jobs: {usageData?.totalJobs}
</div>

{/* WORKERS SECTION */}
<div className="mb-4">
  <h3 className="font-semibold text-gray-800 mb-2">👷 Workers</h3>

  {usageData?.workers?.length === 0 ? (
    <p className="text-gray-400 text-sm">No workers found</p>
  ) : (
    usageData?.workers?.slice(0, 5).map((w, i) => (
      <p key={i} className="text-sm text-blue-600">
        • {w.fullName}
      </p>
    ))
  )}
</div>

{/* JOBS SECTION */}
<div className="mb-4">
  <h3 className="font-semibold text-gray-800 mb-2">💼 Jobs Posted</h3>

  {usageData?.jobs?.length === 0 ? (
    <p className="text-gray-400 text-sm">No jobs found</p>
  ) : (
    usageData?.jobs?.slice(0, 5).map((j, i) => (
      <p key={i} className="text-sm text-purple-600">
        • {j.jobTitle}
      </p>
    ))
  )}
</div>

         
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Delete Anyway
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}