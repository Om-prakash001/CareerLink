import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import {
  Briefcase,
  MapPin,
  IndianRupee,
  GraduationCap,
  Trash2,
  RotateCcw,
  Pencil,
} from "lucide-react";

export default function EmployerPost() {
  const { api, user } = useAppContext();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");

  const [editingJob, setEditingJob] = useState(null);
  const [expandedJobs, setExpandedJobs] = useState({});

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    experience: "",
    skills: [],
  });

  // ================= TOGGLE DESCRIPTION =================
  const toggleReadMore = (id) => {
    setExpandedJobs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // ================= FETCH JOBS =================
  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/jobs/employer/jobs?status=${status}`);

      setJobs(res.data.jobs || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "employer") fetchJobs();
  }, [user, status]);

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      toast.success("Job deleted");
      fetchJobs();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Delete failed");
    }
  };

  // ================= RESTORE =================
  const handleRestore = async (id) => {
    try {
      await api.put(`/jobs/restore/${id}`);
      toast.success("Job restored");
      fetchJobs();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Restore failed");
    }
  };

  // ================= EDIT =================
  const handleEditClick = (job) => {
    setEditingJob(job);

    setEditForm({
      title: job.title || "",
      description: job.description || "",
      location: job.location || "",
      salary: job.salary || "",
      experience: job.experience || "",
      skills: job.skills || [],
    });
  };

  // ================= UPDATE =================
  const handleUpdateJob = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(`/jobs/${editingJob._id}`, editForm);

      toast.success("Job updated");

      setJobs((prev) =>
        prev.map((job) => (job._id === editingJob._id ? res.data.job : job)),
      );

      setEditingJob(null);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    }
  };

  if (!user || user.role !== "employer") {
    return (
      <p className="pt-28 text-center text-red-500 font-semibold">
        Access denied
      </p>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-28 max-w-4xl mx-auto text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          <Briefcase size={18} /> My Jobs
        </h1>

        <div className="flex items-center gap-3">
          {/* ✅ SINGLE COUNT */}
          <div
            className={`px-3 py-1 rounded text-xs font-medium
             ${
               status === "open"
                 ? "bg-green-500/10 text-green-400 border border-green-500/20"
                 : status === "closed"
                   ? "bg-red-500/10 text-red-400 border border-red-500/20"
                   : "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
             }
             `}
          >
            {jobs.length}{" "}
            {status === "all"
              ? "Total Jobs"
              : status === "open"
                ? "Open Jobs"
                : "Closed Jobs"}
          </div>

          {/* FILTER */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-black/40 border border-white/10 px-3 py-1 rounded-md text-sm"
          >
            <option value="all" className="bg-gray-900 text-white">
              All
            </option>
            <option value="open" className="bg-gray-900 text-white">
              Open
            </option>
            <option value="closed" className="bg-gray-900 text-white">
              Closed
            </option>
          </select>
        </div>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : jobs.length === 0 ? (
        <p className="text-center text-gray-400">No jobs found</p>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white/5 border border-white/10 p-4 rounded-xl gap-1 hover:border-indigo-400 transition"
            >
              {/* TITLE */}
              <h2 className="text-indigo-400 font-semibold text-lg">
                {job.title}
              </h2>

              {/* INFO */}
              <div className="flex gap-3 text-sm text-gray-300 mt-2 flex-wrap">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <IndianRupee size={12} /> {job.salary}
                </span>
                <span className="flex items-center gap-1">
                  <GraduationCap size={12} /> {job.experience}
                </span>
              </div>

              {/* DESCRIPTION */}
              <p className="text-sm mt-2 text-gray-300">
                {expandedJobs[job._id]
                  ? job.description
                  : job.description?.slice(0, 120)}
              </p>

              {job.description?.length > 120 && (
                <button
                  onClick={() => toggleReadMore(job._id)}
                  className="text-indigo-400 text-xs mt-1"
                >
                  {expandedJobs[job._id] ? "Show Less" : "Show More"}
                </button>
              )}

              {/* SKILLS */}
              {job.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {job.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-indigo-500/10 hover:bg-indigo-500 border border-indigo-500/20 text-indigo-300 hover:text-white rounded text-[11px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* STATUS */}
              <p className="text-xs mt-2 text-gray-400">
                Status:{" "}
                <span
                  className={
                    job.status === "open" ? "text-green-400" : "text-red-400"
                  }
                >
                  {job.status}
                </span>
                {job.isDeleted && (
                  <span className="ml-2 text-red-500">(Deleted)</span>
                )}
              </p>

              {/* ACTIONS */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleEditClick(job)}
                  className="flex items-center gap-1 bg-indigo-600 px-2 py-1 rounded text-xs"
                >
                  <Pencil size={12} /> Edit
                </button>

                {!job.isDeleted ? (
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="flex items-center gap-1 bg-red-600 px-2 py-1 rounded text-xs"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                ) : (
                  <button
                    onClick={() => handleRestore(job._id)}
                    className="flex items-center gap-1 bg-green-600 px-2 py-1 rounded text-xs"
                  >
                    <RotateCcw size={12} /> Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL ================= */}
      {editingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* BLUR BACKGROUND */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setEditingJob(null)}
          />

          {/* MODAL */}
          <div className="relative z-10 w-full max-w-xl bg-black/30 border border-white/10 rounded-xl p-5">
            <h2 className="text-lg font-semibold text-indigo-400 mb-4">
              Edit Job
            </h2>

            <form onSubmit={handleUpdateJob} className="space-y-1">
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Title</h2>
              <input
                className="w-full bg-black/40 p-2 rounded"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
                placeholder="Title"
              />
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Description</h2>

              <textarea
                className="w-full bg-black/40 p-2 rounded h-32"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    description: e.target.value,
                  })
                }
                placeholder="Description"
              />
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Location</h2>

              <input
                className="w-full bg-black/40 p-2 rounded"
                value={editForm.location}
                onChange={(e) =>
                  setEditForm({ ...editForm, location: e.target.value })
                }
                placeholder="Location"
              />
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Salary</h2>

              <input
                className="w-full bg-black/40 p-2 rounded"
                value={editForm.salary}
                onChange={(e) =>
                  setEditForm({ ...editForm, salary: e.target.value })
                }
                placeholder="Salary"
              />
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Experience</h2>

              <input
                className="w-full bg-black/40 p-2 rounded"
                value={editForm.experience}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    experience: e.target.value,
                  })
                }
                placeholder="Experience"
              />
              <h2 className="text-sm font-semibold text-indigo-400 mb-1"> Skills</h2>

              <input
                className="w-full bg-black/40 p-2 rounded"
                value={editForm.skills.join(",")}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    skills: e.target.value.split(","),
                  })
                }
                placeholder="Skills"
              />
              

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                  className="bg-gray-600 px-3 py-1 rounded text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-indigo-600 px-3 py-1 rounded text-sm"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
