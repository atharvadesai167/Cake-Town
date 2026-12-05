
import { useState } from "react";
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

function ManageCakes() {
  const navigate = useNavigate();

  const [cakes, setCakes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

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

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setForm({
        ...form,
        image: URL.createObjectURL(file),
      });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (editingId) {
      setCakes((previous) =>
        previous.map((cake) =>
          cake.id === editingId
            ? { ...form, id: editingId }
            : cake
        )
      );
    } else {
      setCakes((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (cake) => {
    setForm({ ...cake });
    setEditingId(cake.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this cake?")) {
      setCakes((previous) =>
        previous.filter((cake) => cake.id !== id)
      );
    }
  };

  const filteredCakes = cakes.filter((cake) =>
    cake.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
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
                onClick={() => setShowForm(false)}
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
                    min="1"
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
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 rounded-xl border border-orange-200 hover:bg-orange-50 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#8b4b2b] hover:bg-[#713b22] text-white font-semibold"
                >
                  {editingId ? "Update Cake" : "Save Cake"}
                </button>
              </div>

            </form>
          </div>
        )}

        {/* Cake Cards */}
        {filteredCakes.length > 0 ? (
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

                    <span className={`text-xs px-3 py-1 rounded-full ${
                      cake.available
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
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
                      onClick={() => handleDelete(cake.id)}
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
          CakeTown Admin · Cake data is temporary until database integration
        </p>

      </main>
    </div>
  );
}

export default ManageCakes;
