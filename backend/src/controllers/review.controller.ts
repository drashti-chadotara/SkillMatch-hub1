import Review from "../models/review.model";
import Worker from "../models/Worker.model";
import Business from "../models/business.model";

/* ================= CREATE REVIEW ================= */

export const createReview = async (req:any,res:any)=>{

try{

const {fromId,fromType,toId,toType,rating,review}=req.body;

/* prevent duplicate review */

const existing = await Review.findOne({
  fromId,
  toId
});

if(existing){

  return res.json({
    success:false,
    message:"Review already submitted"
  });

}

/* create review */

const newReview = await Review.create({
  fromId,
  fromType,
  toId,
  toType,
  rating,
  review
});

/* ================= UPDATE RATING ================= */

const reviews = await Review.find({toId});

const total = reviews.reduce((sum,r)=>sum+r.rating,0);

const avg = total / reviews.length;

if(toType==="worker"){

 await Worker.findByIdAndUpdate(toId,{
  rating:avg,
  totalReviews:reviews.length
 });

}

if(toType==="business"){

 await Business.findByIdAndUpdate(toId,{
  rating:avg,
  totalReviews:reviews.length
 });

}

res.json({
 success:true,
 data:newReview
});

}catch(err){

res.status(500).json({
 success:false,
 message:"Server error"
});

}

};



/* ================= GET REVIEWS ================= */

export const getReviews = async (req:any,res:any)=>{

try{

const {userId}=req.params;

const reviews = await Review.find({
  toId:userId
})

/* ⭐ THIS IS IMPORTANT */

.populate("fromId","businessName email phone")

.sort({createdAt:-1});

res.json({
 success:true,
 reviews
});

}catch(err){

res.status(500).json({
 success:false,
 message:"Error fetching reviews"
});

}

};