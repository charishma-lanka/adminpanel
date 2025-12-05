import React, { useState } from "react";
import { Menu, Search, Bell, User, Settings, LogOut } from "lucide-react";

function Navbar({ collapsed, setCollapsed }) {
  const [openProfile, setOpenProfile] = useState(false);

  return (
    <div
      className={`fixed top-0 h-20 bg-[#111827] text-white flex items-center px-6 shadow-md z-50 transition-all duration-300 ${
        collapsed ? "left-16" : "left-64"
      } right-0`}
    >
    
      <div className="flex items-center gap-6">

        
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-300 hover:text-white"
        >
          <Menu size={22} />
        </button>
      </div>

      
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="bg-[#1f2937] text-white pl-10 pr-4 py-2 
                       rounded-lg focus:outline-none focus:ring-2 
                       focus:ring-gray-600 w-96"
          />
          <Search
            size={18}
            className="absolute left-3 top-2.5 text-gray-400"
          />
        </div>
      </div>

    
      <div className="ml-auto flex items-center gap-6">
        <Bell size={20} className="text-gray-300 hover:text-white cursor-pointer" />

        
        <div className="relative">
          <div
            onClick={() => setOpenProfile(!openProfile)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="admin"
              className="w-9 h-9 rounded-full border border-gray-400"
            />
            <span className="text-white font-medium">Super Admin</span>
          </div>

         
          {openProfile && (
            <div className="absolute right-0 mt-3 w-44 bg-white text-black rounded shadow-lg py-2 z-50">
              <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100">
                <User size={18} /> Profile
              </button>

              <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100">
                <Settings size={18} /> Settings
              </button>

              <button
                className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100"
                onClick={() => {
                  setOpenProfile(false);
                  window.location.href = "/login";
                }}
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
