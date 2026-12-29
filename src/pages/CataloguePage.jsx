import React, { useState } from "react";
import {
  Page,
  Navbar,
  NavLeft,
  NavRight,
  Link,
  Icon,
  Block,
  Button,
  f7,
} from "framework7-react";
import { Tag, ShoppingBag, DollarSign, FileText, Upload, X } from "lucide-react";
import TopNavbar from "../components/TopNavbar";

// Mock images (using placeholder URLs for demonstration; replace with actual image paths if available)
const placeholderImage1 = "https://via.placeholder.com/150/FF5733/FFFFFF?text=Leather+Jacket";
const placeholderImage2 = "https://via.placeholder.com/150/33FF57/FFFFFF?text=Backpack";
const placeholderImage3 = "https://via.placeholder.com/150/3357FF/FFFFFF?text=Sneakers";

const CataloguePage = () => {
  const [items, setItems] = useState([
    {
      name: "Leather Jacket",
      category: "Fashion Wear",
      price: "99.99",
      description: "Premium black leather jacket with a modern fit.",
      image: { url: placeholderImage1 }, // Mock image
    },
    {
      name: "Canvas Backpack",
      category: "Bags",
      price: "49.99",
      description: "Durable canvas backpack for everyday use.",
      image: { url: placeholderImage2 }, // Mock image
    },
    {
      name: "Running Sneakers",
      category: "Footwear",
      price: "79.99",
      description: "Comfortable sneakers for running and casual wear.",
      image: { url: placeholderImage3 }, // Mock image
    },
  ]);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: null,
  });
  const [preview, setPreview] = useState(null);
  const [popupOpened, setPopupOpened] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
      setPreview(files[0] ? URL.createObjectURL(files[0]) : null);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = () => {
    if (formData.name && formData.category && formData.price) {
      setLoading(true);
      setTimeout(() => {
        setItems([...items, formData]);
        setFormData({ name: "", category: "", price: "", description: "", image: null });
        setPreview(null);
        setPopupOpened(false);
        setLoading(false);

        f7.toast.create({
          text: "Item added successfully!",
          closeTimeout: 2000,
        }).open();
      }, 800);
    } else {
      f7.toast.create({
        text: "Please fill all required fields!",
        closeTimeout: 2000,
      }).open();
    }
  };

  return (
    <Page>
      {/* Top Navbar */}
     <TopNavbar title="Catalogue App" />
      {/* Header */}
      <Block strong className="text-center text-2xl text-teal-500">
        Browse Our Catalogue
        <p className="mt-4 text-lg text-gray-600">
          Explore our collection of items and add new ones.
        </p>
        <Button fill large onClick={() => setPopupOpened(true)} className="mt-4">
          Add New Item
        </Button>
      </Block>

      {/* Catalogue Preview */}
      <Block>
        <h3 className="text-lg font-semibold mb-2">Catalogue Preview</h3>
        {items.length === 0 ? (
          <p className="text-gray-500 text-center">No items in the catalogue yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 shadow hover:shadow-md transition"
              >
                {item.image && (
                  <img
                    src={item.image.url || URL.createObjectURL(item.image)}
                    alt={item.name}
                    className="w-full h-40 object-cover rounded-lg mb-2"
                  />
                )}
                <h4 className="font-bold text-lg">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-green-600 font-semibold">${item.price}</p>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </Block>

      {/* Custom Modal */}
      {popupOpened && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 mx-4">
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-2 mb-4">
              <h2 className="text-lg font-bold">Add New Catalogue Item 🛍️</h2>
              <Button small onClick={() => setPopupOpened(false)} className="text-gray-500">
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Form */}
            <form className="space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Image Upload */}
              <div className="flex flex-col items-center">
                <label className="relative w-24 h-24">
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="hidden"
                    onChange={handleInputChange}
                  />
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-50">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <Upload className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </label>
                <p className="text-xs text-gray-500 mt-2">Upload Image</p>
              </div>

              {/* Name */}
              <div>
                <label className="text-sm font-medium">Item Name</label>
                <div className="flex items-center border rounded-lg px-3 py-2">
                  <Tag className="w-5 h-5 text-gray-400 mr-2" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter item name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-medium">Category</label>
                <div className="flex items-center border rounded-lg px-3 py-2">
                  <ShoppingBag className="w-5 h-5 text-gray-400 mr-2" />
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full outline-none text-sm bg-transparent"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Fashion Wear">Fashion Wear</option>
                    <option value="Bags">Bags</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Footwear">Footwear</option>
                  </select>
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="text-sm font-medium">Price</label>
                <div className="flex items-center border rounded-lg px-3 py-2">
                  <DollarSign className="w-5 h-5 text-gray-400 mr-2" />
                  <input
                    type="number"
                    name="price"
                    placeholder="e.g., 49.99"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium">Description</label>
                <div className="flex items-start border rounded-lg px-3 py-2">
                  <FileText className="w-5 h-5 text-gray-400 mr-2 mt-1" />
                  <textarea
                    name="description"
                    placeholder="Enter item description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full outline-none text-sm resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="button"
                disabled={loading}
                onClick={handleSubmit}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium shadow-md hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Item"}
              </button>
            </form>
          </div>
        </div>
      )}
    </Page>
  );
};

export default CataloguePage;