import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import EditCategory from "./EditCategory";
import DeleteCategoryPopup from "./DeleteCategoryPopup";

export default function CategoryList() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("categories"));
    if (saved) setCategories(saved);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-gray-100 p-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-black">Category List</h1>

          <button
            onClick={() => navigate("/addcategory")}
            className="bg-yellow-500 text-white px-5 py-2 rounded-lg shadow hover:bg-yellow-600"
          >
            + Add Category
          </button>
        </div>

        {/* TABLE */}
        <div className="rounded-xl border border-gray-300 overflow-visible">
          {categories.length === 0 ? (
            <p className="p-5 text-gray-600 text-lg">No categories added yet.</p>
          ) : (
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-black text-white">
                <tr>
                  <th className="py-3 px-4 border-r border-gray-600">S.No</th>
                  <th className="py-3 px-4 border-r border-gray-600">Category Name</th>
                  <th className="py-3 px-4 border-r border-gray-600">Description</th>
                  <th className="py-3 px-4 border-r border-gray-600">Image</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((c, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                    <td className="py-3 px-4 border-r border-gray-300">{index + 1}</td>

                    <td className="py-3 px-4 border-r border-gray-300">{c.name}</td>

                    <td className="py-3 px-4 border-r border-gray-300">{c.description}</td>

                    <td className="py-3 px-4 border-r border-gray-300">
                      <img
                        src={c.image}
                        alt="Category"
                        className="w-12 h-12 object-cover rounded border"
                      />
                    </td>

                    <td className="py-3 px-4 relative">
                      <button
                        onClick={() => setOpenMenu(openMenu === index ? null : index)}
                        className="p-2 rounded hover:bg-gray-200"
                      >
                        <BsThreeDotsVertical size={20} />
                      </button>

                     {openMenu === index && (
  <div className="absolute right-2 mt-2 bg-white shadow-lg border border-gray-200 rounded-lg w-28 z-50">
    
    <button
      onClick={() => {
        setOpenMenu(null);   // Close menu
        setEditIndex(index); // Open edit modal
      }}
      className="w-full text-left px-4 py-2 hover:bg-gray-100"
    >
      Edit
    </button>

    <button
      onClick={() => {
        setOpenMenu(null);     // Close menu
        setDeleteIndex(index); // Open delete modal
      }}
      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
    >
      Delete
    </button>

  </div>
)}

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* EDIT MODAL */}
      {editIndex !== null && (
        <EditCategory
          index={editIndex}
          categories={categories}
          setCategories={setCategories}
          onClose={() => setEditIndex(null)}
        />
      )}

      {/* DELETE MODAL */}
      {deleteIndex !== null && (
        <DeleteCategoryPopup
          index={deleteIndex}
          categories={categories}
          setCategories={setCategories}
          onClose={() => setDeleteIndex(null)}
        />
      )}
    </div>
  );
}
