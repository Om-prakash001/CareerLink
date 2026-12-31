import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import {
  MapPin,
  IndianRupee,
  GraduationCap,
  Trash2,
  RotateCcw,
  Mail,
} from "lucide-react";
import toast from "react-hot-toast";

export default function GetAllJobs() {
  const { api } = useAppContext();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedJobs, setExpandedJobs] = useState({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [status, setStatus] = useState("all");

  // ================= FETCH =================
  const fetchJobs = async () => {
    try {
      setLoading(true);

      let url = `/superadmin/jobs?page=${page}&limit=10`;
      if (status !== "all") url += `?status=${status}`;

      const res = await api.get(url);
      setJobs(res.data.jobs);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [status, page]);

  // ================= TOGGLE DESCRIPTION =================
  const toggleReadMore = (id) => {
    setExpandedJobs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      toast.success("Job deleted");
      fetchJobs();
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };

  // ================= RESTORE =================
  const handleRestore = async (id) => {
    try {
      await api.put(`/jobs/restore/${id}`);
      toast.success("Job restored");
      fetchJobs();
    } catch (err) {
      toast.error(err?.response?.data?.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <div className="max-w-6xl  mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Jobs Management</h1>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-black/40 border border-white/20 px-4 py-2 rounded-xl"
          >
            <option value="all" className="bg-gray-900 text-white">All</option>
            <option value="open" className="bg-gray-900 text-white">Open</option>
            <option value="closed" className="bg-gray-900 text-white">Closed</option>
          </select>
        </div>

        {/* CARDS */}
        <div className="grid gap-3">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-10 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 transition-all"
            >
              {/* TITLE */}
              <h2 className="font-semibold text-indigo-400 mb-1 text-lg">
                {job.title}
              </h2>

              {/* LOCATION / SALARY / EXPERIENCE */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-2">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {job.location || "N/A"}
                </span>

                <span className="flex items-center gap-1">
                  <IndianRupee size={12} /> {job.salary || "N/A"}
                </span>

                <span className="flex items-center gap-1">
                  <GraduationCap size={15} /> {job.experience || "N/A"}
                </span>
              </div>

              {/* DESCRIPTION */}
              <div className="mb-3">
                <p
                  className={`text-gray-200 text-[14px] whitespace-pre-line ${
                    expandedJobs[job._id] ? "" : "line-clamp-2"
                  }`}
                >
                  {job.description}
                </p>

                {job.description?.length > 80 && (
                  <button
                    onClick={() => toggleReadMore(job._id)}
                    className="text-indigo-400 text-[11px] mt-1 hover:underline"
                  >
                    {expandedJobs[job._id] ? "Show Less" : "Read More"}
                  </button>
                )}
              </div>

              {/* SKILLS */}
              <div className="flex flex-wrap gap-1 mb-3">
                {job.skills?.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded text-[12px] backdrop-blur-md hover:bg-indigo-500 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* EMPLOYER INFO */}
              <div className="flex items-center gap-3 mb-3 bg-black/30 p-2 rounded-xl">
                <img
                  src={job.postedBy?.profilePhoto}
                  className="w-8 h-8 rounded-full object-cover border border-white/20"
                />

                <div>
                  <p className="text-sm font-medium">{job.postedBy?.name}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <Mail size={12} /> {job.postedBy?.email}
                  </p>
                </div>
              </div>

              {/* STATUS */}
              <p className="text-xs mb-3">
                Status:{" "}
                <span
                  className={job.isDeleted ? "text-red-400" : "text-green-400"}
                >
                  {job.isDeleted ? "Deleted" : job.status}
                </span>
              </p>

              {/* ACTIONS */}
              <div className="flex gap-2">
                {!job.isDeleted ? (
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="flex items-center gap-1 bg-red-500/80 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                ) : (
                  <button
                    onClick={() => handleRestore(job._id)}
                    className="flex items-center gap-1 bg-green-500/80 text-white px-3 py-1 rounded text-xs hover:bg-green-600 transition"
                  >
                    <RotateCcw size={12} /> Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center items-center gap-4 mt-6 pb-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-white/10 rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-gray-300">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-white/10 rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
