import { useEffect, useState } from "react";
import api from "../services/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const approve = async (id) => {
    await api.post(`/orders/approve/${id}`);
    loadOrders();
  };

  const badgeColor = (status) => {
    return status === "approved"
      ? "bg-green-600"
      : "bg-yellow-500";
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Kelola Order</h1>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Mobil</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-3">User #{o.user_id}</td>
                <td className="p-3 font-medium">{o.name}</td>
                <td className="p-3">
                  <span
                    className={`text-white px-3 py-1 rounded-full text-sm ${badgeColor(
                      o.payment_status
                    )}`}
                  >
                    {o.payment_status}
                  </span>
                </td>
                <td className="p-3">
                  {o.payment_status !== "approved" && (
                    <button
                      onClick={() => approve(o.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
