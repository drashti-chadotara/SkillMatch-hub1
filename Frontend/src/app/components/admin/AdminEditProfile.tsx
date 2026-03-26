import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import { Camera, Save } from "lucide-react";

export default function AdminEditProfile() {

  const { id: adminId } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    role: "",
    status: "",
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  /* =========================
     LOAD ADMIN PROFILE
  ========================= */

  useEffect(() => {

    if (!adminId) return;

    const loadProfile = async () => {
      try {

        const res = await axios.get(
          `http://localhost:5000/api/admin/profile/${adminId}`
        );

        setFormData({
          name: res.data.name || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
          address: res.data.address || "",
          city: res.data.city || "",
          role: res.data.role || "",
          status: res.data.status || "",
        });

        if (res.data.avatar) {
          setPreview(`http://localhost:5000${res.data.avatar}`);
        }

      } catch (err) {
        console.log("LOAD ERROR:", err);
      }
    };

    loadProfile();

  }, [adminId]);


  /* =========================
     INPUT CHANGE
  ========================= */

  const handleChange = (e: any) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  /* =========================
     AVATAR CHANGE
  ========================= */

  const handleAvatar = (e: any) => {

    const file = e.target.files[0];

    if (file) {

      setAvatarFile(file);

      setPreview(URL.createObjectURL(file));

    }

  };


  /* =========================
     SUBMIT PROFILE UPDATE
  ========================= */

  const handleSubmit = async (e: any) => {

    e.preventDefault();

    try {

      const form = new FormData();

      form.append("name", formData.name);
      form.append("email", formData.email);
      form.append("phone", formData.phone);
      form.append("address", formData.address);
      form.append("city", formData.city);
      form.append("role", formData.role);
      form.append("status", formData.status);

      if (avatarFile) {
        form.append("avatar", avatarFile);
      }

      await axios.put(
        `http://localhost:5000/api/admin/profile/${adminId}`,
        form
      );

      alert("Profile Updated Successfully ❤️");

    } catch (err) {

      console.log("UPDATE ERROR:", err);

      alert("Something went wrong!");

    }

  };


  return (

    <div className="flex">

      <AdminSidebar />

      {/* MAIN CONTENT */}

      <div className="ml-64 w-full min-h-screen bg-gray-100 p-10">

        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">

          {/* AVATAR */}

          <div className="flex justify-center mb-6">

            <div className="relative">

              <img
                src={preview || "/default-user.png"}
                className="w-32 h-32 rounded-full object-cover border"
              />

              <label className="absolute bottom-0 right-0 bg-cyan-500 p-2 rounded-full cursor-pointer">

                <Camera className="text-white w-5 h-5" />

                <input
                  type="file"
                  className="hidden"
                  onChange={handleAvatar}
                />

              </label>

            </div>

          </div>


          {/* FORM */}

          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

            <Field label="Full Name" name="name" value={formData.name} onChange={handleChange} />

            <Field label="Email" name="email" value={formData.email} onChange={handleChange} />

            <Field label="Phone" name="phone" value={formData.phone} onChange={handleChange} />

            <Field label="Address" name="address" value={formData.address} onChange={handleChange} />

            <Field label="City" name="city" value={formData.city} onChange={handleChange} />

            <Field label="Role" name="role" value={formData.role} onChange={handleChange} />

            <Field label="Status" name="status" value={formData.status} onChange={handleChange} />


            <button
              className="col-span-2 mt-4 flex items-center justify-center gap-2 bg-cyan-600 text-white font-semibold py-3 rounded-lg hover:bg-cyan-700 transition"
            >
              <Save className="w-5 h-5" /> Save Changes
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}


/* ======================
   INPUT COMPONENT
====================== */

function Field({ label, ...props }: any) {

  return (

    <div>

      <label className="font-semibold text-gray-700">
        {label}
      </label>

      <input
        {...props}
        className="w-full border rounded-lg p-3 mt-1 text-gray-700 focus:ring focus:ring-cyan-300 outline-none"
      />

    </div>

  );

}