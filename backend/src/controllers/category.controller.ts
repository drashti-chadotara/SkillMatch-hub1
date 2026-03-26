import Category from "../models/Category.model";
import Worker from "../models/Worker.model";
import Job from "../models/job.model";

/* ================= NORMALIZE CATEGORY ================= */

const normalize = (str: string) =>
str.toLowerCase().replace(/\s+/g, "-").trim();


/* ================= GET ALL CATEGORIES ================= */

export const getCategories = async (req, res) => {

try{

const categories =
await Category.find().sort({ createdAt: -1 });

res.json(categories);

}catch{

res.status(500).json({
message:"Error fetching categories"
});

}

};


/* ================= ADD CATEGORY ================= */

export const addCategory = async (req, res) => {

try{

let { name, group } = req.body;

if(!name || !group){

return res.status(400).json({
message:"Name and group required"
})

}

/* NORMALIZE CATEGORY */

const slug = normalize(name);

/* CHECK DUPLICATE */

const exists =
await Category.findOne({
name: { $regex: new RegExp(`^${slug}$`, "i") }
});

if(exists){

return res.status(400).json({
message:"Category already exists"
});

}

/* CREATE CATEGORY */

const category = await Category.create({
name: slug,
group
});

res.status(201).json(category);

}catch(err){

console.log("CATEGORY ERROR:", err);

res.status(500).json({
message:"Error adding category"
});

}

};

// GET /api/categories/:id/usage

export const getCategoryUsage = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    const categoryName = normalize(category.name);

    // ✅ FIXED
    const workers = await Worker.find({
      skillCategory: categoryName
    });

    const jobs = await Job.find({
      category: categoryName
    });

    console.log("Workers:", workers.length);
    console.log("Jobs:", jobs.length);

    res.json({
      totalWorkers: workers.length,
      totalJobs: jobs.length,
      workers,
      jobs,
    });

  } catch (err) {
    console.log("🔥 USAGE ERROR:", err);

    res.status(500).json({
      message: "Error fetching usage"
    });
  }
};
/* ================= DELETE CATEGORY ================= */

export const deleteCategory = async (req, res) => {

try{

await Category.findByIdAndDelete(req.params.id);

res.json({
message:"Category deleted"
});

}catch{

res.status(500).json({
message:"Error deleting category"
});

}

};


/* ================= ACTIVE CATEGORIES ================= */

export const getAllCategories = async (req, res) => {

try{

const categories =
await Category.find({ active: true });

res.json(categories);

}catch{

res.status(500).json({
message:"Error fetching categories"
});

}

};

