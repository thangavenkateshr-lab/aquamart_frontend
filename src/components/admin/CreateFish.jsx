
import { useState } from "react";
import {
  FiUploadCloud,
  FiX,
  FiCheckCircle,
  } from "react-icons/fi";

export default function CreateFish() {
  const [fish, setFish] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: "",
    images: [],
  });

  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const selectedFiles = Array.from(files);

      setFish((prev) => ({
        ...prev,
        images: [...prev.images, ...selectedFiles],
      }));

      setPreviews((prev) => [
        ...prev,
        ...selectedFiles.map((file) => URL.createObjectURL(file)),
      ]);

      e.target.value = "";
    } else {
      setFish((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(previews[index]);

    setPreviews((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setFish((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", fish.name);
    formData.append("price", fish.price);
    formData.append("category", fish.category);
    formData.append("description", fish.description);
    formData.append("stock", fish.stock);

    fish.images.forEach((image) => {
      formData.append("images", image);
    });

    console.log("Fish FormData:", [...formData.entries()]);

    // Connect your createFish API action here.
  };

  const handleReset = () => {
    previews.forEach((url) => URL.revokeObjectURL(url));

    setFish({
      name: "",
      price: "",
      category: "",
      description: "",
      stock: "",
      images: [],
    });

    setPreviews([]);
  };

  const inputStyle =
    "w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition";

  return (
    <div className="w-full h-screen bg-gray-950 flex items-center justify-center p-3 md:p-5 overflow-hidden">

      {/* Main Container */}
      <div className="w-full max-w-5xl h-full max-h-[850px] bg-gray-900 rounded-2xl shadow-xl border border-gray-800 flex flex-col overflow-hidden">

        {/* Header - Fixed */}
        <div className="border-b border-gray-800 p-5 md:p-6 shrink-0">

          <div className="flex items-center gap-3">

            <div className="bg-cyan-500/10 p-3 rounded-xl">
              <p>Fi</p>
            </div>

            <div>
              <h1 className="text-2xl text-white font-bold">
                Add New Fish
              </h1>

              <p className="text-gray-400 text-sm mt-1">
                Add a new fish to your aquarium store.
              </p>
            </div>

          </div>
        </div>

        {/* Scrollable Form Area */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 min-h-0 overflow-y-auto p-5 md:p-8 space-y-7 custom-scrollbar"
        >

          {/* Basic Details */}
          <div>

            <h2 className="text-white font-semibold text-lg mb-5">
              Fish Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Fish Name *
                </label>

                <input
                  required
                  type="text"
                  name="name"
                  maxLength={200}
                  value={fish.name}
                  onChange={handleChange}
                  placeholder="Betta Fish"
                  className={inputStyle}
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Fish Category *
                </label>

                <select
                  required
                  name="category"
                  value={fish.category}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select Category</option>
                  <option value="Fresh Fish">Fresh Fish</option>
                  <option value="Prawns">Prawns</option>
                  <option value="Crabs">Crabs</option>
                  <option value="Squid">Squid</option>
                  <option value="Lobster">Lobster</option>
                  <option value="Dry Fish">Dry Fish</option>
                  <option value="Fish Fillets">Fish Fillets</option>
                  <option value="Shellfish">Shellfish</option>
                  <option value="Goldfish">Goldfish</option>
                  <option value="Betta Fish">Betta Fish</option>
                  <option value="Guppy">Guppy</option>
                  <option value="Molly">Molly</option>
                  <option value="Tetra">Tetra</option>
                  <option value="Angelfish">Angelfish</option>
                  <option value="Fighter_Fish">Fighter Fish</option>
                  <option value="Koi Fish">Koi Fish</option>
                  <option value="Discus">Discus</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Price (₹) *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  name="price"
                  value={fish.price}
                  onChange={handleChange}
                  placeholder="250"
                  className={inputStyle}
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Stock Quantity *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  name="stock"
                  value={fish.stock}
                  onChange={handleChange}
                  placeholder="50"
                  className={inputStyle}
                />
              </div>

            </div>
          </div>

          {/* Description */}
          <div>

            <label className="block text-gray-300 mb-2">
              Fish Description *
            </label>

            <textarea
              required
              rows="5"
              name="description"
              value={fish.description}
              onChange={handleChange}
              placeholder="Write fish description..."
              className={`${inputStyle} resize-none`}
            />

          </div>

          {/* Images */}
          <div>

            <label className="block text-gray-300 mb-3">
              Upload Fish Images *
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-700 hover:border-cyan-500 rounded-xl p-8 cursor-pointer transition">

              <FiUploadCloud className="text-cyan-400 text-4xl mb-3" />

              <p className="text-white font-medium">
                Click to upload fish images
              </p>

              <p className="text-gray-500 text-sm mt-2">
                PNG, JPG, WEBP
              </p>

              <input
                required={fish.images.length === 0}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={handleChange}
                className="hidden"
              />

            </label>

            {/* Image Preview */}
            {previews.length > 0 && (

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">

                {previews.map((image, index) => (

                  <div key={image} className="relative">

                    <img
                      src={image}
                      alt={`Fish ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-gray-700"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
                    >
                      <FiX />
                    </button>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-800">

            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-white transition"
            >
              Reset
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-gray-950 px-8 py-3 rounded-lg font-semibold transition"
            >
              <FiCheckCircle />
              Add Fish
            </button>

          </div>

        </form>
      </div>

      {/* Custom Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #111827;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0891b2;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
        }
      `}</style>

    </div>
  );
}
