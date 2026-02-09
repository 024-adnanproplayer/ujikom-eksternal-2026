import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Navbar() {
  const [isAdmin, setIsadmin] = useState();

  const getAdmin = async () => {
    try {
      const res = await api.get("/user", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      console.log(res)
      console.log("asdasd")
      setIsadmin(res);
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    getAdmin()
  }, [])

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between sticky top-0 z-50">
        
       <div className="flex justify-center items-center gap-3">
          <img
          src="/photos/tesla.svg"
          alt='Logo'
          width={120}
          height={100}
          />
          </div>

      <div className="hidden md:flex gap-3 font-semibold text-[#171A20]">
        <Link to="/" className="hover:bg-blue-600 rounded-sm p-2 transition duration-300 cursor-pointer">Vehicles</Link>
        <Link to="/orders" className="hover:bg-gray-100 rounded-sm p-2 transition duration-300 cursor-pointer">Energy</Link>
        <Link to="home" className="hover:bg-gray-100 rounded-sm p-2 transition duration-300 cursor-pointer">Home</Link>
        <Link to="/orders" className="hover:bg-gray-100 rounded-sm p-2 transition duration-300 cursor-pointer">Orders</Link>
        <Link to="/about" className="hover:bg-gray-100 rounded-sm p-2 transition duration-300 cursor-pointer">About</Link>
      </div>

         <div className="flex justify-center items-center gap-1">
            <div className="hover:bg-gray-100 p-1 rounded-md">
          <img
          src="/photos/tanya.svg"
          alt='Logo'
          width={25}
          height={50}
          />
          </div>

           <div className="hover:bg-gray-100 p-1 rounded-md">
          <img
          src="/photos/bumi.svg"
          alt='Logo'
          width={25}
          height={50}
          />
          </div>

        <div className="hover:bg-gray-100 p-1 rounded-md">
            <Link to="/">
          <img
          src="/photos/person.svg"
          alt='Logo'
          width={25}
          height={50}
          />
          </Link>
        </div>
    </div>

    </nav>
  ); 
}