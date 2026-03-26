import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
{
  fromId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Business",   // ⭐ VERY IMPORTANT
    required: true
  },

  fromType: {
    type: String,
    enum: ["worker","business"],
    required: true
  },

  toId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: "toType",  // ⭐ Optional but better
    required: true
  },

  toType: {
    type: String,
    enum: ["worker","business"],
    required: true
  },

  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },

  review: {
    type: String,
    required: true
  }

},
{ timestamps:true }
);

export default mongoose.model("Review", reviewSchema);