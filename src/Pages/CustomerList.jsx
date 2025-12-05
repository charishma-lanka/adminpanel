import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import EditCustomerList from "./EditCustomerList";
import DeleteCustomerPopup from "./DeleteCustomerPopup";

export default function CustomerList() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("customers"));
    if (saved) setCustomers(saved);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-gray-100 p-10">
      <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-black">Customer List</h1>

          <button
            onClick={() => navigate("/addcustomer")}
            className="bg-yellow-500 text-white px-5 py-2 rounded-lg shadow hover:bg-yellow-600"
          >
            + Add Customer
          </button>
        </div>

        <div className="rounded-xl border border-gray-300 overflow-visible">
          {customers.length === 0 ? (
            <p className="p-5 text-gray-600 text-lg">No customers added yet.</p>
          ) : (
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-black text-white">
                <tr>
                  <th className="py-3 px-4 border-r border-gray-600">S.No</th>
                  <th className="py-3 px-4 border-r border-gray-600">First Name</th>
                  <th className="py-3 px-4 border-r border-gray-600">Last Name</th>
                  <th className="py-3 px-4 border-r border-gray-600">Email</th>
                  <th className="py-3 px-4 border-r border-gray-600">Phone</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((c, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                    <td className="py-3 px-4 border-r border-gray-300">{index + 1}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{c.firstName}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{c.lastName}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{c.email}</td>
                    <td className="py-3 px-4 border-r border-gray-300">{c.phone}</td>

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

      {/* Edit Modal */}
      {editIndex !== null && (
        <EditCustomerList
          index={editIndex}
          customers={customers}
          setCustomers={setCustomers}
          onClose={() => setEditIndex(null)}
        />
      )}

      {/* Delete Modal */}
      {deleteIndex !== null && (
        <DeleteCustomerPopup
          index={deleteIndex}
          customers={customers}
          setCustomers={setCustomers}
          onClose={() => setDeleteIndex(null)}
        />
      )}
    </div>
  );
}
