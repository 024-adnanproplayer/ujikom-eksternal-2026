import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function AdminCars() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [form, setForm] = useState({ name: "", price: "" });
  const [newCar, setNewCar] = useState({ name: "", price: "" });

  const fetchCars = async () => {
    try {
      const res = await api.get("/cars", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setCars(res.data.reverse());
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user.token) fetchCars();
  }, [user.token]);

  // --- Edit / Update ---
  const handleEdit = (car) => {
    setEditingCar(car);
    setForm({ name: car.name, price: car.price });
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/cars/${editingCar.id}`, form, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchCars();
      setEditingCar(null);
    } catch (err) {
      console.log(err);
    }
  };

  // --- Delete ---
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus mobil ini?")) return;
    try {
      await api.delete(`/cars/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchCars();
    } catch (err) {
      console.log(err);
    }
  };

  // --- Create ---
  const handleCreate = async () => {
    if (!newCar.name || !newCar.price) return alert("Isi semua field");
    try {
      await api.post("/cars", newCar, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setNewCar({ name: "", price: "" });
      fetchCars();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Admin Cars</h1>

      {/* --- Create New Car --- */}
      <div className="mb-4 p-4 border rounded bg-white flex gap-2">
        <input
          type="text"
          placeholder="Name"
          value={newCar.name}
          onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
          className="border p-2 rounded flex-1"
        />
        <input
          type="number"
          placeholder="Price"
          value={newCar.price}
          onChange={(e) => setNewCar({ ...newCar, price: e.target.value })}
          className="border p-2 rounded w-32"
        />
        <button
          onClick={handleCreate}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Create
        </button>
      </div>

      {/* --- Cars Table --- */}
      <table className="w-full border bg-white">
        <thead>
          <tr className="border">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id} className="border">
              <td className="p-2 border">{car.id}</td>
              <td className="p-2 border">{car.name}</td>
              <td className="p-2 border">{car.price}</td>
              <td className="p-2 border flex gap-2">
                <button
                  onClick={() => handleEdit(car)}
                  className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(car.id)}
                  className="bg-red-500 px-2 py-1 rounded text-white hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- Edit Modal --- */}
      {editingCar && (
        <div className="mt-4 p-4 border rounded bg-white">
          <h2 className="font-bold mb-2">Edit Car {editingCar.id}</h2>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 mb-2 w-full rounded"
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="border p-2 mb-2 w-full rounded"
          />
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-4 py-2 rounded mr-2 hover:bg-green-600 transition"
          >
            Update
          </button>
          <button
            onClick={() => setEditingCar(null)}
            className="bg-gray-400 px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
