import { useEffect, useState } from "react";
import api from "../services/api";

const UserCars = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    api.get("/cars").then(res => setCars(res.data));
  }, []);

  const orderCar = async (carId) => {
    await api.post("/orders", { user_id: 1, car_id: carId }); // dummy user
    alert("Order berhasil");
  };

  return (
    <>
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Daftar Mobil Tesla</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {cars.map(car => (
          <div key={car.id} className="bg-white shadow rounded p-4">
            <img
          src="/photos/compositor.jpg"
          alt='Tesla Model S'
          width={500}
          height={100}
          />
            <h2 className="text-xl font-semibold">{car.name}</h2>
            <p className="text-gray-600 mb-4">Rp {car.price.toLocaleString()}</p>
            <button
              onClick={() => orderCar(car.id)}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
            >
              Order
            </button>
          </div>
        ))}
      </div>
    </div>
    <div className="bg-gray-100">
        <div className="text-gray-500 font-semibold flex gap-5 items-center justify-center p-10">
    <h1>©2025</h1>
    <h1>Contact</h1>
    <h1>Privacy & Legal</h1>
    </div>
        </div>
        </>
  );
};


export default UserCars;
