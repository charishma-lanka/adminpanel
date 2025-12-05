import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddCustomer() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    let msg = "";

    if (name === "firstName" && value.trim() === "") msg = "Enter first name";
    if (name === "lastName" && value.trim() === "") msg = "Enter last name";

    if (name === "email") {
      if (value.trim() === "") msg = "Enter email";
      else if (!value.endsWith("@gmail.com"))
        msg = "Email must end with @gmail.com";
    }

    if (name === "phone") {
      if (value.trim() === "") msg = "Enter phone number";
      else if (!/^\d{10}$/.test(value))
        msg = "Phone must be exactly 10 digits";
    }

    setErrors({ ...errors, [name]: msg });
  };

  const validateForm = () => {
    let temp = {};
    let ok = true;

    if (!form.firstName) {
      temp.firstName = "Enter first name";
      ok = false;
    }
    if (!form.lastName) {
      temp.lastName = "Enter last name";
      ok = false;
    }
    if (!form.email) {
      temp.email = "Enter email";
      ok = false;
    } else if (!form.email.endsWith("@gmail.com")) {
      temp.email = "Email must end with @gmail.com";
      ok = false;
    }

    if (!form.phone) {
      temp.phone = "Enter phone number";
      ok = false;
    } else if (!/^\d{10}$/.test(form.phone)) {
      temp.phone = "Phone must be exactly 10 digits";
      ok = false;
    }

    setErrors(temp);
    return ok;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      toast.error("Please fix all errors!");
      return;
    }

    let stored = JSON.parse(localStorage.getItem("customers")) || [];
    stored.push(form);

    localStorage.setItem("customers", JSON.stringify(stored));

    toast.success("Customer added successfully!");

    setTimeout(() => {
      navigate("/customerlist");
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-10">
      <ToastContainer />

      {/* FULL-WIDTH WHITE CARD (same as screenshot) */}
      <div className="w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-200">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-black">Add Customer</h1>

          <Link
            to="/customerlist"
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md"
          >
            Customer List
          </Link>
        </div>

        {/* FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* First Name */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              placeholder="Enter first name"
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
            <label className="block font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              placeholder="Enter last name"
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
            <label className="block font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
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
            <label className="block font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-1">* {errors.phone}</p>
            )}
          </div>
        </div>

        {/* BUTTON */}
        <div className="mt-12">
          <button
            onClick={handleSubmit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-10 py-4 rounded-lg shadow-lg"
          >
            Add Customer
          </button>
        </div>
      </div>
    </div>
  );
}
