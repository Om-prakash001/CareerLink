import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import {
  Users,
  UserCheck,
  UserX,
  Briefcase,
  ClipboardList,
} from "lucide-react";

// ================= GLASS CARD =================
const Card = ({ title, value, icon, color }) => {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl p-6
        bg-white/10 backdrop-blur-xl
        border border-white/10
        shadow-[0_8px_30px_rgb(0,0,0,0.25)]
        hover:scale-[1.03] hover:shadow-2xl
        transition-all duration-300
      "
    >
      {/* dark overlay glow */}
      <div className="absolute inset-0 bg-black/20 opacity-60" />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-gray-300 text-sm tracking-wide">{title}</p>
          <h2 className="text-3xl font-bold text-white mt-1">
            {value ?? 0}
          </h2>
        </div>

        <div
          className={`p-3 rounded-xl text-white ${color} shadow-lg`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

// ================= DASHBOARD =================
export default function SuperAdminDashboard() {
  const { api } = useAppContext();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.get("/superadmin/dashboard");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-gray-300">
        Loading dashboard...
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-400">
        Failed to load dashboard
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 py-10 bg-gradient-to-br from-black via-gray-900 to-black">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white">
          Super Admin Dashboard
        </h1>
        <p className="text-gray-400 mt-2">
          Monitor platform activity in real time
        </p>
      </div>

      {/* USERS */}
      <h2 className="text-xl font-semibold text-gray-300 mb-4">
        Users Overview
      </h2>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <Card
          title="Total Users"
          value={stats.users.totalUsers}
          icon={<Users size={20} />}
          color="bg-indigo-600"
        />
        <Card
          title="Seekers"
          value={stats.users.totalSeekers}
          icon={<UserCheck size={20} />}
          color="bg-green-600"
        />
        <Card
          title="Employers"
          value={stats.users.totalEmployers}
          icon={<UserX size={20} />}
          color="bg-blue-600"
        />
        <Card
          title="Deleted Users"
          value={stats.users.deletedUsers}
          icon={<UserX size={20} />}
          color="bg-red-600"
        />
      </div>

      {/* JOBS */}
      <h2 className="text-xl font-semibold text-gray-300 mb-4">
        Jobs Overview
      </h2>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Card
          title="Total Jobs"
          value={stats.jobs.totalJobs}
          icon={<Briefcase size={20} />}
          color="bg-indigo-600"
        />
        <Card
          title="Active Jobs"
          value={stats.jobs.activeJobs}
          icon={<Briefcase size={20} />}
          color="bg-green-600"
        />
        <Card
          title="Closed Jobs"
          value={stats.jobs.closedJobs}
          icon={<Briefcase size={20} />}
          color="bg-yellow-600"
        />
        
      </div>

      {/* APPLICATIONS */}
      <h2 className="text-xl font-semibold text-gray-300 mb-4">
        Applications Overview
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <Card
          title="Total Applications"
          value={stats.applications.totalApplications}
          icon={<ClipboardList size={20} />}
          color="bg-indigo-600"
        />
        <Card
          title="Pending"
          value={stats.applications.pendingApplications}
          icon={<ClipboardList size={20} />}
          color="bg-yellow-600"
        />
        <Card
          title="Selected"
          value={stats.applications.selectedApplications}
          icon={<ClipboardList size={20} />}
          color="bg-green-600"
        />
        <Card
          title="Rejected"
          value={stats.applications.rejectedApplications}
          icon={<ClipboardList size={20} />}
          color="bg-red-600"
        />
      </div>
    </div>
  );
}