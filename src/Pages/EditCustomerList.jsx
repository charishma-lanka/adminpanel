import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditCustomerList({ index, customers, setCustomers, onClose }) {
  const initialData = customers[index] || {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  };

  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});

  // LIVE VALIDATION + UPDATE
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Block typing more than 10 digits for phone
    if (name === "phone" && !/^\d{0,10}$/.test(value)) return;

    setForm({ ...form, [name]: value });

    let newErrors = { ...errors };

    // LIVE EMAIL VALIDATION
    if (name === "email") {
      if (!value.endsWith("@gmail.com")) {
        newErrors.email = "Please end with @gmail.com";
      } else {
        delete newErrors.email;
      }
    }

    // LIVE PHONE VALIDATION
    if (name === "phone") {
      if (value.length !== 10) {
        newErrors.phone = "Please enter exactly 10 digits";
      } else {
        delete newErrors.phone;
      }
    }

    setErrors(newErrors);
  };

  // FINAL VALIDATION ON SUBMIT
  const validate = () => {
    let newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = "Enter first name";
    if (!form.lastName.trim()) newErrors.lastName = "Enter last name";

    if (!form.email.trim()) newErrors.email = "Enter email";
    else if (!form.email.endsWith("@gmail.com"))
      newErrors.email = "Email must end with @gmail.com";

    if (!form.phone.trim()) newErrors.phone = "Enter phone number";
    else if (form.phone.length !== 10)
      newErrors.phone = "Phone must be exactly 10 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const updated = [...customers];
    updated[index] = form;

    setCustomers(updated);
    localStorage.setItem("customers", JSON.stringify(updated));

    toast.success("Customer updated successfully!", {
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
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-black mb-8">
          Edit Customer
        </h2>

        {/* FORM GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* First Name */}
          <div>
            <label className="block font-bold text-black mb-2">First Name</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="w-full px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.firstName && (
              <p className="text-red-600 text-sm mt-1">* {errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block font-bold text-black mb-2">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="w-full px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.lastName && (
              <p className="text-red-600 text-sm mt-1">* {errors.lastName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-bold text-black mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">* {errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-bold text-black mb-2">Phone Number</label>
            <input
              type="text"
              name="phone"
              maxLength={10}
              value={form.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-1">* {errors.phone}</p>
            )}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-4 mt-10">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-black font-semibold px-6 py-3 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}
