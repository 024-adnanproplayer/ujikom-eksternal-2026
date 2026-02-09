import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./admin/AdminLayout";
import AdminCars from "./admin/AdminCars";
import AdminOrders from "./admin/AdminOrders";

import UserLayout from "./layouts/UserLayout";
import UserCars from "./pages/UserCars";
import UserOrders from "./pages/UserOrders";
import HomePage from "./pages/Home";
import About from "./pages/About";

import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const role = "admin"; // "user" | "admin"

  return (
    <Routes>
      {/* USER ROUTES */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<UserCars />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/orders" element={<UserOrders />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ADMIN ROUTES */}
      {role === "admin" ? (
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="cars" element={<AdminCars />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      ) : (
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
      )}

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
