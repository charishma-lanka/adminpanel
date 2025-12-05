import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import { useState } from "react";
import Login from "./Components/Login";
import Dashboard from "./Pages/Dashboard";
import CustomerList from "./Pages/CustomerList";
import AddCustomer from "./Pages/AddCustomer"; 
import EditCustomerList from "./Pages/EditCustomerList";
import AddCategory from "./Pages/AddCategory"; 
import CategoryList from "./Pages/CategoryList"; 
import EditCategory from "./Pages/EditCategory";
import SubCategoryList from "./Pages/SubCategoryList";
import AddSubCategory from "./Pages/AddSubCategory"; 
import EditSubCategory from "./Pages/EditSubCategory";
import ProductList from "./Pages/ProductList";
import AddProduct from "./Pages/Addproduct";
import EditProduct from "./Pages/EditProduct"; 
import OrderList from "./Pages/OrderList";
function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  
  const hideLayout = location.pathname === "/login";

  return (
    <>
      {!hideLayout && (
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
      )}

      <div className="flex w-full h-screen">
        {!hideLayout && <Sidebar collapsed={collapsed} />}

        <div
          className={`flex-1 transition-all duration-300 
            ${
              hideLayout
                ? "ml-0 mt-0 p-0 bg-transparent h-screen"
                : collapsed
                ? "ml-16 mt-14 p-6 bg-gray-100 min-h-screen"
                : "ml-64 mt-14 p-6 bg-gray-100 min-h-screen"
            }`}
        >
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
             <Route path="/customerlist" element={<CustomerList />} />
             <Route path="/addcustomer" element={<AddCustomer />} /> 
             <Route path="/editcustomerlist/:id" element={<EditCustomerList />} />
              <Route path="/categorylist" element={<CategoryList />} />
               <Route path="/addcategory" element={<AddCategory />} /> 
                <Route path="/editcategory/:id" element={<EditCategory />} />
                 <Route path="/subcategorylist" element={<SubCategoryList />} />
               <Route path="/addsubcategory" element={<AddSubCategory />} /> 
                <Route path="/editsubcategory/:id" element={<EditSubCategory />} /> 
                 <Route path="/productlist" element={<ProductList />} />
               <Route path="/addproduct" element={<AddProduct />} /> 
                <Route path="/editproduct/:id" element={<EditProduct />} />
                <Route path="/orderlist" element={<OrderList />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
