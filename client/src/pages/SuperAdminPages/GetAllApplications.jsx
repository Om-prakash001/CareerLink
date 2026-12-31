import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import {
  Briefcase,
  User,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

export default function GetAllApplications() {
  const { api } = useAppContext();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // ================= FETCH =================
  const fetchApplications = async () => {
    try {
      setLoading(true);

      let url = `/superadmin/applications?page=${page}&limit=10`;

      if (status) {
        url += `&status=${status}`;
      }

      const res = await api.get(url);

      setApplications(res.data.applications);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [page, status]);

  // ================= STATUS BADGE =================
  const getStatusUI = (s) => {
    switch (s) {
      case "pending":
        return (
          <span className="flex items-center gap-1 text-yellow-400">
            <Clock size={14} /> Pending
          </span>
        );
      case "selected":
        return (
          <span className="flex items-center gap-1 text-green-400">
            <CheckCircle size={14} /> Selected
          </span>
        );
      case "rejected":
        return (
          <span className="flex items-center gap-1 text-red-400">
            <XCircle size={14} /> Rejected
          </span>
        );
      case "closed":
        return (
          <span className="flex items-center gap-1 text-gray-400">
            Closed
          </span>
        );
      default:
        return s;
    }
  };

  // ================= UI =================
  return (
    <div className="min-h-screen pt-24 px-6 bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">
          Applications Management
        </h1>

        {/* FILTER */}
        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          className="bg-black/40 border border-white/20 px-4 py-2 rounded-xl outline-none"
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="selected">Selected</option>
          <option value="rejected">Rejected</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center text-gray-400">Loading...</div>
      ) : (
        <>
          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border border-white/10 rounded-xl overflow-hidden">
              <thead className="bg-white/10 text-gray-300">
                <tr>
                  <th className="p-4 text-left">Seeker</th>
                  <th className="text-left">Job</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Applied At</th>
                </tr>
              </thead>

              <tbody>
                {applications.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center p-6 text-gray-400">
                      No applications found
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr
                      key={app._id}
                      className="border-t border-white/10 hover:bg-white/5 transition"
                    >
                      {/* SEEKER */}
                      <td className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                          {app.seeker?.profilePhoto ? (
                            <img
                              src={app.seeker.profilePhoto}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User size={16} />
                          )}
                        </div>

                        <span>{app.seeker?.name}</span>
                      </td>

                      {/* JOB */}
                      <td>
                        <div className="flex items-center gap-2">
                          <Briefcase size={16} />
                          {app.job?.title}
                        </div>
                      </td>

                      {/* STATUS */}
                      <td>{getStatusUI(app.status)}</td>

                      {/* DATE */}
                      <td className="text-gray-400 text-sm">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 bg-white/10 rounded-lg disabled:opacity-40"
            >
              Prev
            </button>

            <span className="text-gray-300">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 bg-white/10 rounded-lg disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}