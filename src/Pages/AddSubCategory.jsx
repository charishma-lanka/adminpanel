import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddSubCategory() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [errors, setErrors] = useState({
    name: "",
    description: "",
    image: "",
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const maxSize = 3 * 1024 * 1024;

      if (file.size > maxSize) {
        setErrors((prev) => ({
          ...prev,
          image: "* Image must be less than 3MB",
        }));

        setImage(null);
        setImagePreview(null);
        toast.error("This image is larger than 3MB. Please select a smaller file.");

        e.target.value = "";
        return;
      }

      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, image: "" }));
    }
  };

  const handleAddCategory = () => {
    let valid = true;
    const newErrors = { name: "", description: "", image: "" };

    if (!name.trim()) {
      newErrors.name = "* Please fill the sub category name";
      valid = false;
    }

    if (!description.trim()) {
      newErrors.description = "* Please fill the description";
      valid = false;
    }

    if (!image) {
      newErrors.image = "* Please upload an image";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    const existing = JSON.parse(localStorage.getItem("subcategories")) || [];

    const newCategory = {
      id: Date.now(),
      name,
      description,
      image: URL.createObjectURL(image),
    };

    existing.push(newCategory);
    localStorage.setItem("subcategories", JSON.stringify(existing));

    toast.success("Sub Category added successfully!");

    setTimeout(() => navigate("/subcategoryList"), 1500);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-10">
      <ToastContainer />

      {/* Main White Card */}
      <div className="w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-200">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-black">Add Sub Category</h1>

          <button
            onClick={() => navigate("/subcategoryList")}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md"
          >
            Sub Category List
          </button>
        </div>

        {/* FORM GRID */}
        <div className="grid grid-cols-1 gap-10">

          {/* Sub Category Name */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Sub Category Name
            </label>

            <input
              type="text"
              placeholder="Enter sub category name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              className="w-1/2 px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />

            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Description
            </label>

            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, description: "" }));
                }
              }}
              className="w-3/4 min-h-[200px] px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400 resize-y"
            />

            {errors.description && (
              <p className="text-red-600 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Upload Image */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Upload Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-1/3 px-3 py-2 border bg-gray-50 rounded-lg"
            />

            {errors.image && (
              <p className="text-red-600 text-sm mt-1">{errors.image}</p>
            )}

            {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>
        </div>

        {/* ADD BUTTON */}
        <div className="mt-12">
          <button
            onClick={handleAddCategory}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-10 py-4 rounded-lg shadow-lg"
          >
            Add Sub Category
          </button>
        </div>
      </div>
    </div>
  );
}
