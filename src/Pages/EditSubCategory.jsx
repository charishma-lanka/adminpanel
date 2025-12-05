import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditSubCategory({
  index,
  subCategories,
  setSubCategories,
  onClose,
}) {
  const initialData = subCategories[index];

  const [form, setForm] = useState(initialData);
  const [newImageFile, setNewImageFile] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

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

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Sub category name is required";
    if (!form.description.trim())
      newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const updated = [...subCategories];

    updated[index] = {
      ...form,
      image: newImageFile ? URL.createObjectURL(newImageFile) : form.image,
    };

    setSubCategories(updated);
    localStorage.setItem("subCategories", JSON.stringify(updated));

    toast.success("Sub Category updated successfully!", {
      position: "top-center",
    });

    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex justify-center items-center z-50">
      <ToastContainer />

      <motion.div
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 200 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="bg-white shadow-2xl rounded-xl p-6 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          Edit Sub Category
        </h2>

        {/* NAME */}
        <label className="block mb-1 font-bold text-black">
          Sub Category Name
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-1"
        />
        {errors.name && (
          <p className="text-red-600 text-sm mb-3">{errors.name}</p>
        )}

        {/* DESCRIPTION */}
        <label className="block mb-1 font-bold text-black">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 mb-1 min-h-[120px]"
        />
        {errors.description && (
          <p className="text-red-600 text-sm mb-3">{errors.description}</p>
        )}

       {/* IMAGE */}
<label className="block mb-1 font-bold text-black"> Upload Image</label>

<input
  type="file"
  accept="image/*"
  onChange={handleImageChange}
  className="w-full border rounded-lg p-2 mb-3"
/>

{form.image && (
  <img
    src={form.image}
    alt="Preview"
    className="w-28 h-28 rounded-lg border object-cover"
  />
)}


        {/* BUTTONS */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleSubmit}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg"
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
