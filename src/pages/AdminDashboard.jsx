import { useNavigate } from "react-router-dom";
import Owners from "./Owners";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex flex-col">
      
      {/* HEADER */}
      <div className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyGymSpace Admin</h1>

        <button
          onClick={logout}
          className="px-4 py-2 bg-black text-white rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto">
        <Owners />
      </div>
    </div>
  );
}
