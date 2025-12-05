import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ChevronRight,
  ChevronDown,
  List,
  UserPlus,
  Layers,
  Package,
  ShoppingCart,
  LogOut,
} from "lucide-react";

import EveruchiLogo from "../assets/Everuchi Logo .jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar({ collapsed }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const isDropdownActive = (paths) => {
    return paths.includes(location.pathname);
  };

  return (
    <div
      className={`h-screen bg-[#1E2A38] text-white flex flex-col justify-between fixed top-0 left-0 transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* TOP SECTION */}
      <div>
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-5 bg-[#0F172A]">
          <img src={EveruchiLogo} className="w-10 h-10 rounded-full object-cover" />
          {!collapsed && (
            <h1 className="text-lg font-semibold text-yellow-400">Everuchi</h1>
          )}
        </div>

        {/* Navigation */}
        <nav className="mt-4 text-sm space-y-2">
          {/* Dashboard */}
          <Link to="/dashboard">
            <div
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition ${
                location.pathname === "/dashboard"
                  ? "bg-yellow-600 text-white font-semibold hover:bg-red-400 hover:text-black"
                  : "text-gray-300 hover:bg-[#0F172A]"
              }`}
            >
              <LayoutDashboard />
              {!collapsed && <span>Dashboard</span>}
            </div>
          </Link>

          {/* CUSTOMERS */}
          <div>
            <div
              onClick={() => toggleDropdown("customers")}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:text-yellow-400"
            >
              <div className="flex items-center gap-3">
                <Users
                  className={isDropdownActive(["/customerlist", "/addcustomer"]) ? "text-yellow-400" : ""}
                />
                {!collapsed && (
                  <span
                    className={
                      isDropdownActive(["/customerlist", "/addcustomer"])
                        ? "text-yellow-400"
                        : ""
                    }
                  >
                    Customers
                  </span>
                )}
              </div>
              {!collapsed && (openDropdown === "customers" ? <ChevronDown /> : <ChevronRight />)}
            </div>

            {!collapsed && openDropdown === "customers" && (
              <div className="ml-10 mt-1 space-y-2">
                <Link
                  to="/customerlist"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/customerlist" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <List size={16} /> <span>Customer List</span>
                </Link>

                <Link
                  to="/addcustomer"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/addcustomer" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <UserPlus size={16} /> <span>Add Customer</span>
                </Link>
              </div>
            )}
          </div>

          {/* CATEGORY */}
          <div>
            <div
              onClick={() => toggleDropdown("category")}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:text-yellow-400"
            >
              <div className="flex items-center gap-3">
                <Layers
                  className={
                    isDropdownActive(["/categorylist", "/addcategory"]) ? "text-yellow-400" : ""
                  }
                />
                {!collapsed && (
                  <span
                    className={
                      isDropdownActive(["/categorylist", "/addcategory"])
                        ? "text-yellow-400"
                        : ""
                    }
                  >
                    Category
                  </span>
                )}
              </div>

              {!collapsed && (openDropdown === "category" ? <ChevronDown /> : <ChevronRight />)}
            </div>

            {!collapsed && openDropdown === "category" && (
              <div className="ml-10 mt-1 space-y-2">
                <Link
                  to="/categorylist"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/categorylist" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <List size={16} /> <span>Category List</span>
                </Link>

                <Link
                  to="/addcategory"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/addcategory" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <UserPlus size={16} /> <span>Add Category</span>
                </Link>
              </div>
            )}
          </div>

          {/* SUBCATEGORY */}
          <div>
            <div
              onClick={() => toggleDropdown("subcategory")}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:text-yellow-400"
            >
              <div className="flex items-center gap-3">
                <Layers
                  className={
                    isDropdownActive(["/subcategorylist", "/addsubcategory"]) ? "text-yellow-400" : ""
                  }
                />
                {!collapsed && (
                  <span
                    className={
                      isDropdownActive(["/subcategorylist", "/addsubcategory"])
                        ? "text-yellow-400"
                        : ""
                    }
                  >
                    Sub Category
                  </span>
                )}
              </div>

              {!collapsed && (openDropdown === "subcategory" ? <ChevronDown /> : <ChevronRight />)}
            </div>

            {!collapsed && openDropdown === "subcategory" && (
              <div className="ml-10 mt-1 space-y-2">
                <Link
                  to="/subcategorylist"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/subcategorylist" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <List size={16} /> <span>Sub Category List</span>
                </Link>

                <Link
                  to="/addsubcategory"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/addsubcategory" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <UserPlus size={16} /> <span>Add Sub Category</span>
                </Link>
              </div>
            )}
          </div>

          {/* PRODUCT */}
          <div>
            <div
              onClick={() => toggleDropdown("product")}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:text-yellow-400"
            >
              <div className="flex items-center gap-3">
                <Package
                  className={
                    isDropdownActive(["/productlist", "/addproduct"]) ? "text-yellow-400" : ""
                  }
                />
                {!collapsed && (
                  <span
                    className={
                      isDropdownActive(["/productlist", "/addproduct"])
                        ? "text-yellow-400"
                        : ""
                    }
                  >
                    Product
                  </span>
                )}
              </div>

              {!collapsed && (openDropdown === "product" ? <ChevronDown /> : <ChevronRight />)}
            </div>

            {!collapsed && openDropdown === "product" && (
              <div className="ml-10 mt-1 space-y-2">
                <Link
                  to="/productlist"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/productlist" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <List size={16} /> <span>Product List</span>
                </Link>

                <Link
                  to="/addproduct"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/addproduct" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <UserPlus size={16} /> <span>Add Product</span>
                </Link>
              </div>
            )}
          </div>

          {/* ORDER */}
          <div>
            <div
              onClick={() => toggleDropdown("order")}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:text-yellow-400"
            >
              <div className="flex items-center gap-3">
                <ShoppingCart
                  className={isDropdownActive(["/orderlist"]) ? "text-yellow-400" : ""}
                />
                {!collapsed && (
                  <span
                    className={
                      isDropdownActive(["/orderlist"]) ? "text-yellow-400" : ""
                    }
                  >
                    Order
                  </span>
                )}
              </div>

              {!collapsed && (openDropdown === "order" ? <ChevronDown /> : <ChevronRight />)}
            </div>

            {!collapsed && openDropdown === "order" && (
              <div className="ml-10 mt-1 space-y-2">
                <Link
                  to="/orderlist"
                  className={`flex items-center gap-3 px-2 py-1 rounded hover:text-yellow-400 ${
                    location.pathname === "/orderlist" ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  <List size={16} /> <span>Order List</span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* LOGOUT BOTTOM */}
      <div
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-red-600 hover:text-white mb-4"
      >
        <LogOut />
        {!collapsed && <span>Logout</span>}
      </div>
    </div>
  );
}

export default Sidebar;
