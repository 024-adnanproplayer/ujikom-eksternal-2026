import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <>
      <Navbar />
      <main className="bg-gray-100 min-h-screen">
        <Outlet />
      </main>
    </>
  );
};

export default UserLayout;
