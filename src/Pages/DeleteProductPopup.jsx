import React from "react";
import { toast } from "react-toastify";

export default function DeleteProductPopup({ index, products, setProducts, onClose }) {
  const deleteProduct = () => {
    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);

    localStorage.setItem("products", JSON.stringify(updated));
    toast.success("Product deleted successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/5 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-semibold text-red-600 mb-4">Delete Product</h2>
        <p className="text-gray-700 mb-6">Are you sure you want to delete this product?</p>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={deleteProduct}
            className="px-4 py-2 rounded bg-red-600 text-white"
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}
