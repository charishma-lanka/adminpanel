import React from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function DeleteSubCategoryPopup({
  index,
  subCategories,
  setSubCategories,
  onClose,
}) {
  const handleDelete = () => {
    const updated = subCategories.filter((_, i) => i !== index);

    setSubCategories(updated);
    localStorage.setItem("subCategories", JSON.stringify(updated));

    toast.success("Sub Category deleted successfully!", {
      position: "top-center",
    });

    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex justify-center items-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.4 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl text-center"
      >
        <h2 className="text-xl font-bold mb-4 text-red-600">Confirm Delete</h2>

        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this sub category?
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleDelete}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg"
          >
            Yes, Delete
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
