import multer from "multer";
import path from "path";

/* STORAGE */

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {

    const uniqueName =
      Date.now() +
      "-" +
      file.originalname.replace(/\s/g, ""); // remove spaces

    cb(null, uniqueName);
  }

});

/* FILE FILTER (ONLY IMAGES) */

const fileFilter = (req: any, file: any, cb: any) => {

  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files allowed"), false);
  }

};

/* MULTER INSTANCE */

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

export default upload;