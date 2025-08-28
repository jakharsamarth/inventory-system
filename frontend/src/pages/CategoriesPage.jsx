import { useEffect, useState } from "react";
import api from "../services/api";

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });

  const fetchCategories = () => api.get("/categories").then(res => setCategories(res.data));

  useEffect(() => fetchCategories(), []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    api.post("/categories", form).then(() => { fetchCategories(); setForm({ name: "" }); });
  };
  const handleDelete = id => { if (confirm("Delete this category?")) api.delete(`/categories/${id}`).then(fetchCategories); };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          name="name"
          placeholder="Category Name"
          value={form.name}
          onChange={handleChange}
          className="border rounded p-2 flex-1"
          required
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
      </form>

      <ul className="bg-white rounded shadow divide-y divide-gray-200">
        {categories.map(c => (
          <li key={c._id} className="flex justify-between items-center p-2 hover:bg-gray-50">
            {c.name}
            <button onClick={() => handleDelete(c._id)} className="bg-red-500 text-white px-3 py-1 rounded">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoriesPage;

