import React from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function DeleteProductPopup({ index, products, setProducts, onClose }) {

  const handleDelete = () => {
    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);

    localStorage.setItem("products", JSON.stringify(updated));

    toast.success("Product deleted successfully!", {
      position: "top-center",
    });

    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50">
    
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.35, type: "spring" }}
        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-[0_8px_30px_rgba(0,0,0,0.15)] text-center"
      >
        {/* Heading */}
        <h2 className="text-xl font-bold text-red-600 mb-3">
          Confirm Delete
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Are you sure you want to delete this categoty?
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          
          <button
            onClick={handleDelete}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-sm"
          >
            Yes, Delete
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm"
          >
            Cancel
          </button>

        </div>
      </motion.div>
    </div>
  );
}
