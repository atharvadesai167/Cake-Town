
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Cake,
  ImagePlus,
  X,
  Search,
} from "lucide-react";
import { supabase } from "../../supabaseClient";

function ManageCakes() {
  const navigate = useNavigate();

  const [cakes, setCakes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const emptyForm = {
    name: "",
    description: "",
    price: "",
    category: "Birthday",
    available: true,
    image: "",
  };

  const [form, setForm] = useState(emptyForm);

  const categories = [
    "Birthday",
    "Chocolate",
    "Wedding",
    "Anniversary",
    "Custom Cakes",
    "Other",
  ];

  // Load cakes from Supabase
  const fetchCakes = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase
      .from("cakes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading cakes:", error);
      setMessage("Could not load cakes. Please check your admin login and database permissions.");
    } else {
      setCakes(
        data.map((cake) => ({
          ...cake,
          image: cake.image_url || "",
        }))
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchCakes();
  }, []);

  // Select cake photo
  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setSelectedImage(file);

    setForm((previous) => ({
      ...previous,
      image: URL.createObjectURL(file),
    }));
  };

  // Extract storage file path from public URL
  const getStoragePath = (imageUrl) => {
    if (!imageUrl) return null;

    const marker = "/storage/v1/object/public/cake-images/";
    const index = imageUrl.indexOf(marker);

    if (index === -1) return null;

    return decodeURIComponent(
      imageUrl.substring(index + marker.length)
    );
  };

  // Upload photo to Supabase Storage
  const uploadImage = async (file) => {
    const extension = file.name.split(".").pop();
    const fileName = `${crypto.randomUUID()}.${extension}`;
    const filePath = `cakes/${fileName}`;

    const { error } = await supabase.storage
      .from("cake-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("cake-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  // Save new cake or update existing cake
  const handleSave = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setMessage("");

    let uploadedImageUrl = form.image;

    try {
      // Upload a newly selected image
      if (selectedImage) {
        uploadedImageUrl = await uploadImage(selectedImage);
      }

      const cakeData = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        category: form.category,
        available: form.available,
        image_url: uploadedImageUrl || null,
      };

      if (editingId) {
        const { error } = await supabase
          .from("cakes")
          .update(cakeData)
          .eq("id", editingId);

        if (error) throw error;

        // Remove previous image after successful update
        if (selectedImage && form.originalImage) {
          const oldPath = getStoragePath(form.originalImage);

          if (oldPath) {
            const { error: deleteError } = await supabase.storage
              .from("cake-images")
              .remove([oldPath]);

            if (deleteError) {
              console.error("Old image cleanup failed:", deleteError);
            }
          }
        }

        setMessage("Cake updated successfully!");
      } else {
        const { error } = await supabase
          .from("cakes")
          .insert([cakeData]);

        if (error) throw error;

        setMessage("Cake added successfully!");
      }

      setForm(emptyForm);
      setSelectedImage(null);
      setEditingId(null);
      setShowForm(false);

      await fetchCakes();
    } catch (error) {
      console.error("Error saving cake:", error);
      setMessage(error.message || "Something went wrong while saving the cake.");

      // Clean up newly uploaded image if saving failed
      if (selectedImage && uploadedImageUrl !== form.image) {
        const uploadedPath = getStoragePath(uploadedImageUrl);

        if (uploadedPath) {
          await supabase.storage
            .from("cake-images")
            .remove([uploadedPath]);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  // Edit cake
  const handleEdit = (cake) => {
    setForm({
      name: cake.name,
      description: cake.description || "",
      price: cake.price,
      category: cake.category,
      available: cake.available,
      image: cake.image || "",
      originalImage: cake.image || "",
    });

    setSelectedImage(null);
    setEditingId(cake.id);
    setShowForm(true);
    setMessage("");
  };

  // Delete cake and its photo
  const handleDelete = async (cake) => {
    if (!window.confirm("Are you sure you want to delete this cake?")) {
      return;
    }

    setMessage("");

    try {
      const { error } = await supabase
        .from("cakes")
        .delete()
        .eq("id", cake.id);

      if (error) throw error;

      if (cake.image) {
        const imagePath = getStoragePath(cake.image);

        if (imagePath) {
          const { error: imageError } = await supabase.storage
            .from("cake-images")
            .remove([imagePath]);

          if (imageError) {
            console.error("Image deletion failed:", imageError);
          }
        }
      }

      setMessage("Cake deleted successfully!");
      await fetchCakes();
    } catch (error) {
      console.error("Error deleting cake:", error);
      setMessage(error.message || "Could not delete cake.");
    }
  };

  const filteredCakes = cakes.filter((cake) =>
    cake.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setForm(emptyForm);
    setSelectedImage(null);
    setEditingId(null);
    setShowForm(true);
    setMessage("");
  };

  const closeForm = () => {
    setForm(emptyForm);
    setSelectedImage(null);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#fff8f0] text-[#593522]">

      {/* Header */}
      <header className="bg-white border-b border-orange-100 px-5 md:px-8 py-5">
        <div className="max-w-7xl mx-auto">

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="inline-flex items-center gap-2 text-[#8b4b2b] hover:text-[#593522] font-semibold mb-5 transition"
          >
            <ArrowLeft size={21} />
            Back to Dashboard
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Manage Cakes
              </h1>
              <p className="text-gray-500 mt-1">
                Add, edit and manage your cake collection.
              </p>
            </div>

            <button
              onClick={openAddForm}
              className="flex items-center justify-center gap-2 bg-[#8b4b2b] hover:bg-[#713b22] text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              <Plus size={19} />
              Add New Cake
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-5 md:p-8">

        {/* Success and error messages */}
        {message && (
          <div className="mb-6 bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-[#8b4b2b]">
            {message}
            <button
              onClick={() => setMessage("")}
              className="float-right font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* Search and count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="text-lg font-bold">
              Your Cake Collection
            </h2>
            <p className="text-sm text-gray-500">
              {cakes.length} cakes added
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white border border-orange-200 rounded-xl px-4 py-3 w-full sm:w-72">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search cakes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none w-full text-sm bg-transparent text-[#593522]"
            />
          </div>
        </div>

        {/* Cake Form */}
        {showForm && (
          <div className="bg-white border border-orange-100 rounded-2xl p-5 md:p-7 shadow-sm mb-8">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Cake" : "Add New Cake"}
              </h2>

              <button
                onClick={closeForm}
                className="p-2 rounded-lg hover:bg-orange-50"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">

              <div>
                <label className="block font-semibold text-sm mb-2">
                  Cake Photo
                </label>

                <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-orange-200 rounded-2xl p-6 cursor-pointer hover:bg-orange-50 transition">

                  {form.image ? (
                    <img
                      src={form.image}
                      alt="Cake preview"
                      className="w-40 h-40 object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <ImagePlus size={35} className="text-[#a45b36]" />
                      <span className="text-sm text-gray-500">
                        Click to upload cake photo
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-gray-400 mt-2">
                  Maximum image size: 5 MB
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Cake Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter cake name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full border border-orange-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 text-[#593522]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Price (₹)
                  </label>
                  <input
                    required
                    min="0"
                    step="0.01"
                    type="number"
                    placeholder="Enter price"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full border border-orange-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 text-[#593522]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full border border-orange-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 bg-white text-[#593522]"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Availability
                  </label>
                  <select
                    value={form.available ? "Available" : "Unavailable"}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        available: e.target.value === "Available",
                      })
                    }
                    className="w-full border border-orange-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 bg-white text-[#593522]"
                  >
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="block font-semibold text-sm mb-2">
                  Description
                </label>
                <textarea
                  required
                  rows="4"
                  placeholder="Describe your cake..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full border border-orange-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 resize-none text-[#593522]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="px-6 py-3 rounded-xl border border-orange-200 hover:bg-orange-50 font-semibold disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 rounded-xl bg-[#8b4b2b] hover:bg-[#713b22] text-white font-semibold disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Cake"
                      : "Save Cake"}
                </button>
              </div>

            </form>
          </div>
        )}

        {/* Cake Cards */}
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center text-gray-500">
            Loading your cakes...
          </div>
        ) : filteredCakes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredCakes.map((cake) => (
              <div
                key={cake.id}
                className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                {cake.image ? (
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-52 object-cover"
                  />
                ) : (
                  <div className="w-full h-52 bg-orange-50 flex items-center justify-center">
                    <Cake size={55} className="text-orange-200" />
                  </div>
                )}

                <div className="p-5">

                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-lg">
                      {cake.name}
                    </h3>
                    <span className="text-[#a45b36] font-bold whitespace-nowrap">
                      ₹{cake.price}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {cake.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="bg-orange-50 text-[#8b4b2b] text-xs px-3 py-1 rounded-full">
                      {cake.category}
                    </span>

                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        cake.available
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {cake.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="flex gap-3 mt-5 pt-4 border-t border-orange-100">
                    <button
                      onClick={() => handleEdit(cake)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-orange-50 text-[#8b4b2b] hover:bg-orange-100 font-semibold text-sm"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(cake)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-sm"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="bg-white border border-orange-100 rounded-2xl p-10 md:p-16 text-center">

            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-5">
              <Cake size={38} className="text-[#c58b68]" />
            </div>

            <h3 className="text-xl font-bold mb-2">
              {search ? "No cakes found" : "Your cake collection is empty"}
            </h3>

            <p className="text-gray-500 max-w-sm mx-auto mb-6">
              {search
                ? "Try searching with another cake name."
                : "Start adding your delicious creations. Your cakes will appear here once you add them."}
            </p>

            {!search && (
              <button
                onClick={openAddForm}
                className="inline-flex items-center gap-2 bg-[#8b4b2b] hover:bg-[#713b22] text-white px-6 py-3 rounded-xl font-semibold"
              >
                <Plus size={18} />
                Add Your First Cake
              </button>
            )}

          </div>
        )}

        <p className="text-xs text-gray-400 text-center mt-8">
          CakeTown Admin · Cakes are saved in Supabase
        </p>

      </main>
    </div>
  );
}

export default ManageCakes;
