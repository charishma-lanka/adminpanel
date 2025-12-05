import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddProduct() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [video, setVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  const [errors, setErrors] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    video: "",
  });

  const maxSize = 3 * 1024 * 1024; 

  
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > maxSize) {
        setErrors((prev) => ({ ...prev, image: "* Image must be less than 3MB" }));
        setImage(null);
        setImagePreview(null);
        toast.error("This image is larger than 3MB. Please select a smaller file.");
        e.target.value = "";
        return;
      }

      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, image: "" }));
    }
  };


  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    const maxVideoSize = 15 * 1024 * 1024; 

    if (file) {
      if (file.size > maxVideoSize) {
        setErrors((prev) => ({ ...prev, video: "* Video must be less than 15MB" }));
        setVideo(null);
        setVideoPreview(null);
        toast.error("This video is larger than 15MB. Please select a smaller file.");
        e.target.value = "";
        return;
      }

      setVideo(file);
      setVideoPreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, video: "" }));
    }
  };

  const handleAddProduct = () => {
    let valid = true;

    const newErrors = {
      name: "",
      description: "",
      price: "",
      image: "",
      video: "",
    };

    if (!name.trim()) {
      newErrors.name = "* Please fill the product name";
      valid = false;
    }

    if (!description.trim()) {
      newErrors.description = "* Please fill the description";
      valid = false;
    }

    if (!price.trim()) {
      newErrors.price = "* Please enter product price";
      valid = false;
    }

    if (!image) {
      newErrors.image = "* Please upload an image";
      valid = false;
    }

    if (!video) {
      newErrors.video = "* Please upload a video";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    const existing = JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      id: Date.now(),
      name,
      description,
      price,
      image: URL.createObjectURL(image),
      video: URL.createObjectURL(video),
    };

    existing.push(newProduct);
    localStorage.setItem("products", JSON.stringify(existing));

    toast.success("Product added successfully!");
    setTimeout(() => navigate("/productList"), 1500);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-10">
      <ToastContainer />

    
      <div className="w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-200">

    
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-black">Add Product</h1>

          <button
            onClick={() => navigate("/productList")}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md"
          >
            Product List
          </button>
        </div>

        
        <div className="grid grid-cols-1 gap-8">

        
          <div>
            <label className="block font-medium text-gray-700 mb-2">Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              className="w-1/2 px-4 py-2 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

          
          <div>
            <label className="block font-medium text-gray-700 mb-2">Description</label>
            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, description: "" }));
                }
              }}
              className="w-3/4 min-h-[200px] px-4 py-2 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400 resize-y"
            />
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
          </div>

    
          <div>
            <label className="block font-medium text-gray-700 mb-2">Price</label>
            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                if (e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, price: "" }));
                }
              }}
              className="w-1/4 px-2 py-1 border bg-gray-50 rounded-lg focus:ring-2 focus:ring-yellow-400"
            />
            {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
          </div>

        
          <div className="flex gap-4 w-full">

      
            <div className="w-1/2">
              <label className="block font-medium text-gray-700 mb-2">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-2/3 px-2 py-1 border bg-gray-50 rounded-lg"
              />
              {errors.image && <p className="text-red-600 text-sm mt-1">{errors.image}</p>}

              {imagePreview && (
                <div className="mt-2">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-28 h-28 object-cover rounded-lg border"
                  />
                </div>
              )}
            </div>

        
            <div className="w-1/2">
              <label className="block font-medium text-gray-700 mb-2">Upload Video</label>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="w-2/3 px-2 py-1 border bg-gray-50 rounded-lg"
              />
              {errors.video && <p className="text-red-600 text-sm mt-1">{errors.video}</p>}

              {videoPreview && (
                <div className="mt-2">
                  <video
                    src={videoPreview}
                    controls
                    className="w-32 h-20 rounded-lg border"
                  ></video>
                </div>
              )}
            </div>

          </div>

        </div>

      
        <div className="mt-10">
          <button
            onClick={handleAddProduct}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-10 py-3 rounded-lg shadow-lg"
          >
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
}
