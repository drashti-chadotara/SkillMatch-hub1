import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import WorkerNavbar from "./WorkerNavbar";
import { Target, Star, Send } from "lucide-react";

export default function ReviewSubmission() {

  const { id } = useParams(); // business id
  const navigate = useNavigate();

  const worker = JSON.parse(localStorage.getItem("workerData") || "{}");

  const [business,setBusiness] = useState<any>(null);
  const [reviews,setReviews] = useState<any[]>([]);

  const [rating,setRating] = useState(0);
  const [hoveredRating,setHoveredRating] = useState(0);
  const [review,setReview] = useState("");

  /* =======================
      LOAD BUSINESS
  ======================== */

  useEffect(()=>{

    if(!id) return;

    fetch(`http://localhost:5000/api/business/${id}`)
    .then(res=>res.json())
    .then(data=>setBusiness(data));

  },[id]);


  /* =======================
      LOAD REVIEWS
  ======================== */

  useEffect(()=>{

    fetch(`http://localhost:5000/api/reviews/${worker._id}`)
    .then(res=>res.json())
    .then(data=>{

      if(data.success){
        setReviews(data.reviews);
      }

    });

  },[]);


  /* =======================
      SUBMIT REVIEW
  ======================== */

  const handleSubmit = async (e:any)=>{

    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/reviews/create",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({

        fromId:worker._id,
        fromType:"worker",

        toId:id,
        toType:"business",

        rating,
        review

      })
    });

    const data = await res.json();

    if(data.success){

      alert("Review submitted");

      navigate("/worker/dashboard");

    }

  };


  if(!business){
    return <p className="text-center mt-10">Loading...</p>;
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

      <WorkerNavbar/>

      <div className="py-12 px-4 max-w-2xl mx-auto">

        <Link
          to="/worker/dashboard"
          className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
        >

          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
            <Target className="w-5 h-5"/>
          </div>

          <span className="font-semibold">
            Back
          </span>

        </Link>


        <h1 className="text-3xl font-bold mb-6">
          Review Business
        </h1>


        {/* BUSINESS INFO */}

        <div className="bg-white rounded-xl p-6 mb-6 shadow">

          <div className="flex items-center space-x-4">

            <div className="w-16 h-16 bg-teal-500 rounded-xl flex items-center justify-center">

              <span className="text-white text-xl font-bold">
                {business.businessName?.charAt(0)}
              </span>

            </div>

            <div>

              <h3 className="text-xl font-bold">
                {business.businessName}
              </h3>

              <p className="text-gray-600">
                {business.location}
              </p>

            </div>

          </div>

        </div>


        {/* REVIEW FORM */}

        <div className="bg-white p-8 rounded-xl shadow mb-8">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>

              <label className="font-semibold mb-3 block">
                Rate Experience
              </label>

              <div className="flex space-x-2">

                {[1,2,3,4,5].map((star)=>(

                  <button
                    key={star}
                    type="button"
                    onClick={()=>setRating(star)}
                    onMouseEnter={()=>setHoveredRating(star)}
                    onMouseLeave={()=>setHoveredRating(0)}
                  >

                    <Star
                      className={`w-10 h-10 ${
                        star <= (hoveredRating || rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                      }`}
                    />

                  </button>

                ))}

              </div>

            </div>


            <textarea
              rows={5}
              required
              value={review}
              onChange={(e)=>setReview(e.target.value)}
              className="w-full border rounded-lg p-3"
              placeholder="Write your experience..."
            />


            <button
              type="submit"
              className="w-full flex justify-center items-center space-x-2 bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600"
            >

              <Send className="w-5 h-5"/>

              <span>Submit Review</span>

            </button>

          </form>

        </div>


        {/* MY REVIEWS */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-4">
            My Reviews
          </h2>

          {reviews.length === 0 ? (
            <p>No reviews yet</p>
          ) : (

            reviews.map((r:any)=>(
              <div
                key={r._id}
                className="border p-4 rounded-lg mb-3"
              >

                <div className="flex mb-2">

                  {[...Array(r.rating)].map((_,i)=>(
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}

                </div>

                <p>{r.review}</p>

              </div>
            ))

          )}

        </div>

      </div>

    </div>
  );
}