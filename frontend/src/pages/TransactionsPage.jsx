import { useEffect, useState } from "react";
import api from "../services/api";

function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ product: "", type: "IN", quantity: 0 });

  const fetchTransactions = () => api.get("/transactions").then(res => setTransactions(res.data));
  const fetchProducts = () => api.get("/products").then(res => setProducts(res.data));
  useEffect(() => { fetchTransactions(); fetchProducts(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    api.post("/transactions", form).then(() => { fetchTransactions(); setForm({ product: "", type: "IN", quantity: 0 }); });
  };
  const handleDelete = id => { if (confirm("Delete this transaction?")) api.delete(`/transactions/${id}`).then(fetchTransactions); };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-6">
        <select name="product" value={form.product} onChange={handleChange} className="border rounded p-2 flex-1" required>
          <option value="">Select Product</option>
          {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>

        <select name="type" value={form.type} onChange={handleChange} className="border rounded p-2">
          <option value="IN">IN</option>
          <option value="OUT">OUT</option>
        </select>

        <input name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={handleChange} className="border rounded p-2 w-32" required />

        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
      </form>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Product</th>
              <th className="p-2 border">Type</th>
              <th className="p-2 border">Qty</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t._id} className="hover:bg-gray-50">
                <td className="p-2 border">{t.product?.name || "N/A"}</td>
                <td className="p-2 border">{t.type}</td>
                <td className="p-2 border">{t.quantity}</td>
                <td className="p-2 border">{new Date(t.date).toLocaleString()}</td>
                <td className="p-2 border">
                  <button onClick={() => handleDelete(t._id)} className="bg-red-500 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionsPage;

