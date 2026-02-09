import { useEffect, useState } from "react";
import api from "../services/api";

const UserOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/user/1").then(res => setOrders(res.data)); // dummy user
  }, []);

  const badge = (status) => (status === "approved" ? "bg-green-600" : "bg-yellow-500");

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">History Order</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Mobil</th>
            <th className="p-2">Harga</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-t text-center">
              <td className="p-2">{o.name}</td>
              <td className="p-2">Rp {o.price.toLocaleString()}</td>
              <td className="p-5">
                <span className={`px-2 py-1 rounded text-white font-semibold text-center ${badge(o.payment_status)}`}>
                  {o.payment_status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserOrders;
