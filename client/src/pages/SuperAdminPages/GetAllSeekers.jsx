import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { Trash2, RotateCcw, User } from "lucide-react";
import toast from "react-hot-toast";

export default function GetAllSeeker() {
  const { api } = useAppContext();

  const [seekers, setSeekers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("active"); // active | deleted | all

  // ================= FETCH SEEKERS =================
  const fetchSeekers = async () => {
    try {
      setLoading(true);

      let url = "/superadmin/seekers";

      if (filter === "deleted") {
        url += "?onlyDeleted=true";
      } else if (filter === "active") {
        url += "?includeDeleted=false";
      } else {
        url += "?includeDeleted=true";
      }

      const res = await api.get(url);
      setSeekers(res.data.seekers);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeekers();
  }, [filter]);

  // ================= DELETE USER =================
  const handleDelete = async (id) => {
    try {
      await api.delete(`/superadmin/user/${id}`);
      toast.success("Seeker deleted successfully");
      fetchSeekers();
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Failed to delete seeker";

      toast.error(message);
    }
  };

  // ================= RESTORE USER =================
  const handleRestore = async (id) => {
    try {
      await api.put(`/superadmin/user/restore/${id}`);
      toast.success("Seeker restored successfully");
      fetchSeekers();
    } catch (err) {
     const message =
        err?.response?.data?.message || err?.message || "Failed to restore Seeker";

      toast.error(message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-gray-300">
        Loading seekers...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 bg-gradient-to-br from-black via-gray-900 to-black">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">
          Job Seekers Management
        </h1>

        {/* FILTER */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-black/40 text-white border border-white/20 px-4 py-2 rounded-xl outline-none "
        >
          <option value="active" className="bg-gray-900 text-white">
            Active
          </option>

          <option value="deleted" className="bg-gray-900 text-white">
            Deleted
          </option>

          <option value="all" className="bg-gray-900 text-white">
            All
          </option>
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-white border border-white/10 rounded-xl overflow-hidden">
          <thead className="bg-white/10 text-gray-300">
            <tr>
              <th className="p-4">User</th>
              <th>Email</th>
              <th>Status</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {seekers.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-6 text-gray-400">
                  No seekers found
                </td>
              </tr>
            ) : (
              seekers.map((user) => (
                <tr
                  key={user._id}
                  className="border-t border-white/10 hover:bg-white/5 transition"
                >
                  {/* USER INFO */}
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                      {user.profilePhoto ? (
                        <img
                          src={user.profilePhoto}
                          alt="user"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <User size={18} />
                      )}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </td>

                  {/* EMAIL */}
                  <td className="text-gray-300">{user.email}</td>

                  {/* STATUS */}
                  <td>
                    {user.isDeleted ? (
                      <span className="text-red-400">Deleted</span>
                    ) : (
                      <span className="text-green-400">Active</span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="text-right p-4 flex justify-end gap-3">
                    {/* DELETE */}
                    {!user.isDeleted && (
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="flex items-center gap-1 px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    )}

                    {/* RESTORE */}
                    {user.isDeleted && (
                      <button
                        onClick={() => handleRestore(user._id)}
                        className="flex items-center gap-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-sm"
                      >
                        <RotateCcw size={14} />
                        Restore
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
