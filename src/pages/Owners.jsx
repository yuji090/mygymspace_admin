import { useEffect, useState } from "react";
import adminApi from "../api/adminApi";

export default function Owners() {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwners = async () => {
    try {
      const res = await adminApi.get("/admin/owners");
      setOwners(res.data);
    } catch (err) {
      console.error("Failed to fetch owners", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  const toggleStatus = async (id, currentStatus) => {
    try {
      await adminApi.patch(
        `/admin/owners/${id}/status?active=${!currentStatus}`
      );

      // optimistic UI update
      setOwners((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, active: !currentStatus } : o
        )
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) {
    return <p className="p-6">Loading owners...</p>;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Gym Owners</h2>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Gym</th>
              <th className="p-4">Owner</th>
              <th className="p-4">Email</th>
              <th className="p-4">City</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {owners.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-4 font-medium">{o.gymName}</td>
                <td className="p-4">{o.ownerName}</td>
                <td className="p-4">{o.email}</td>
                <td className="p-4">{o.city}</td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      o.active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {o.active ? "ACTIVE" : "INACTIVE"}
                  </span>
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() => toggleStatus(o.id, o.active)}
                    className={`px-4 py-1 rounded-lg text-white text-sm ${
                      o.active
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {o.active ? "Deactivate" : "Activate"}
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
