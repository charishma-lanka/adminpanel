import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditProduct({ index, products, setProducts, onClose }) {
  const product = products[index];

  const [form, setForm] = useState({
    name: product.name,
    description: product.description,
    price: product.price,
    image: product.image,
    video: product.video,
  });

  const [newImageFile, setNewImageFile] = useState(null);
  const [newVideoFile, setNewVideoFile] = useState(null);
  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // IMAGE < 3MB
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image must be less than 3MB!");
      return;
    }

    setNewImageFile(file);
    setForm({ ...form, image: URL.createObjectURL(file) });
  };

  // VIDEO < 15MB
  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxVideo = 15 * 1024 * 1024; // 15MB

    if (file.size > maxVideo) {
      toast.error("Video must be less than 15MB!");
      e.target.value = "";
      return;
    }

    setNewVideoFile(file);
    setForm({ ...form, video: URL.createObjectURL(file) });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.price.trim()) newErrors.price = "Price is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = () => {
    if (!validate()) return;

    const updated = [...products];

    updated[index] = {
      ...form,
      image: newImageFile ? URL.createObjectURL(newImageFile) : form.image,
      video: newVideoFile ? URL.createObjectURL(newVideoFile) : form.video,
    };

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    toast.success("Product updated successfully!", { position: "top-center" });

    setTimeout(onClose, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex justify-center items-center z-50">
    
      <ToastContainer />

      <motion.div
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 200 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="bg-white shadow-2xl rounded-xl p-6 w-full max-w-2xl"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Edit Product</h2>

        {/* NAME */}
        <label className="block mb-1 font-medium text-gray-700">Product Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-3"
        />
        {errors.name && <p className="text-red-600 text-sm mb-3">{errors.name}</p>}

        {/* DESCRIPTION */}
        <label className="block mb-1 font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-3 min-h-[120px]"
        />
        {errors.description && <p className="text-red-600 text-sm mb-3">{errors.description}</p>}

        {/* PRICE */}
        <label className="block mb-1 font-medium text-gray-700">Price</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          className="w-1/4 border rounded-lg p-2 mb-3"
        />
        {errors.price && <p className="text-red-600 text-sm mb-3">{errors.price}</p>}

       {/* IMAGE + VIDEO SIDE BY SIDE */}
<div className="flex gap-10 mt-6">

  {/* IMAGE SECTION */}
  <div className="w-1/2">
    <label className="block mb-2 font-semibold text-gray-800">
      Upload Image
    </label>

    {/* INPUT FIRST */}
    <input
      type="file"
      accept="image/*"
      onChange={handleImageChange}
      className="w-full border rounded-lg p-2 mb-3"
    />

    {/* PREVIEW BELOW INPUT */}
    {form.image && (
      <img
        src={form.image}
        className="w-40 h-40 object-cover rounded-lg border"
      />
    )}
  </div>

  {/* VIDEO SECTION */}
  <div className="w-1/2">
    <label className="block mb-2 font-semibold text-gray-800">
      Upload Video
    </label>

    {/* INPUT FIRST */}
    <input
      type="file"
      accept="video/*"
      onChange={handleVideoChange}
      className="w-full border rounded-lg p-2 mb-3"
    />

    {/* PREVIEW BELOW INPUT */}
    {form.video && (
      <video
        src={form.video}
        className="w-40 h-40 rounded-lg border"
        controls
      />
    )}
  </div>

</div>


        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSubmit}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg"
          >
            Save Changes
          </button>

          <button
            onClick={onClose}
            className="w-full bg-gray-300 hover:bg-gray-400 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
}
