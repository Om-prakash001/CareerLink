import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";

// GET ALL SEEKERS
export const getAllSeekers = async (req, res) => {
  try {
    const { includeDeleted, onlyDeleted } = req.query; // query params give by frontend

    const filter = { role: "seeker" };

    if (onlyDeleted === "true") {
      filter.isDeleted = true; // only deleted seekers
    } else if (includeDeleted !== "true") {
      filter.isDeleted = false; // only active seekers (default)
    }
    // else show all seekers
    const seekers = await User.find(filter).select("-password");

    res.json({ seekers });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch seekers" });
  }
};

// GET ALL EMPLOYERS
export const getAllEmployers = async (req, res) => {
  try {
    const { includeDeleted, onlyDeleted } = req.query;

    const filter = { role: "employer" };

    if (onlyDeleted === "true") {
      filter.isDeleted = true; // only deleted employers
    } else if (includeDeleted !== "true") {
      filter.isDeleted = false; // only active employers (default)
    }
    // else show all employers
    const employers = await User.find(filter).select("-password");

    res.json({ employers });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch employers" });
  }
};

// GET ALL APPLICATIONS
export const getAllApplications = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    // ✅ define filter
    const filter = {};

    // allowed statuses
    const allowedStatuses = ["pending", "selected", "rejected", "closed"];

    // normalize status
    if (status) {
      const normalized = status.toLowerCase();

      if (allowedStatuses.includes(normalized)) {
        filter.status = normalized;
      }
    }

    // pagination
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const applications = await Application.find(filter)
      .populate("job")
      .populate("seeker", "-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    const totalApplications = await Application.countDocuments(filter);

    res.json({
      totalApplications,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalApplications / limitNumber),
      pageSize: limitNumber,
      applications,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// delete user (soft delete)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Soft delete user
    user.isDeleted = true;
    user.deletedAt = new Date();
    await user.save();

    // 👇 Handle based on role
    if (user.role === "employer") {
      // 1. Close all jobs
      const jobs = await Job.find({ postedBy: user._id });

      const jobIds = jobs.map((job) => job._id);

      // 1. Close all jobs
      await Job.updateMany(
        { postedBy: user._id },
        {
          status: "closed",
          isDeleted: true,
          closedAt: new Date(),
        },
      );

      // 2. Close related applications
      await Application.updateMany({ job: { $in: jobIds } }, [
        {
          $set: {
            previousStatus: {
              $cond: [
                {
                  $or: [
                    { $eq: ["$previousStatus", null] },
                    { $eq: ["$previousStatus", "null"] }, // ✅ handles string "null"
                  ],
                },
                "$status",
                "$previousStatus",
              ],
            },
            status: "closed",
            isDeleted: true,
            isEmployerDeleted: true,
          },
        },
      ]);
    }

    if (user.role === "seeker") {
      // Mark applications
      await Application.updateMany(
        { seeker: user._id },
        {
          isDeleted: true,
          isSeekerDeleted: true,
        },
      );
    }

    res.json({ message: "User deleted successfully (soft delete)" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Restore user
export const restoreUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.isDeleted) {
      return res.status(400).json({ message: "User is already active" });
    }

    // ✅ Restore user
    user.isDeleted = false;
    user.deletedAt = null;
    await user.save();

    // 👇 Restore based on role
    if (user.role === "employer") {
      // 1. Reopen jobs
      const jobs = await Job.find({ postedBy: user._id });

      const jobIds = jobs.map((job) => job._id);

      await Job.updateMany(
        { postedBy: user._id },
        {
          status: "open",
          isDeleted: false,
          closedAt: null,
        },
      );

      // 2. Reopen applications
      await Application.updateMany({ job: { $in: jobIds } }, [
        {
          $set: {
            status: {
              $cond: [
                {
                  $or: [
                    { $eq: ["$previousStatus", null] },
                    { $eq: ["$previousStatus", "null"] }, // 🔥 important fix
                  ],
                },
                "pending",
                "$previousStatus",
              ],
            },

            previousStatus: null,
            isDeleted: false,
            isEmployerDeleted: false,
          },
        },
      ]);
    }

    if (user.role === "seeker") {
      // Restore application visibility
      await Application.updateMany(
        { seeker: user._id },
        {
          isDeleted: false, // ✅ FIX
          isSeekerDeleted: false,
        },
      );
    }

    res.json({ message: "User restored successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// get dashboard status
export const getDashboardStats = async (req, res) => {
  try {
    // USERS
    const totalUsers = await User.countDocuments();
    const totalSeekers = await User.countDocuments({ role: "seeker" });
    const totalEmployers = await User.countDocuments({ role: "employer" });

    const activeUsers = await User.countDocuments({ isDeleted: false });
    const deletedUsers = await User.countDocuments({ isDeleted: true });

    // JOBS
    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({
      status: "open",
      isDeleted: false,
    });
    const closedJobs = await Job.countDocuments({
      status: "closed",
    });

    const deletedJobs = await Job.countDocuments({
      isDeleted: true,
    });

    // APPLICATIONS
    const totalApplications = await Application.countDocuments();
    const pendingApplications = await Application.countDocuments({
      status: "pending",
    });
    const selectedApplications = await Application.countDocuments({
      status: "selected",
    });
    const rejectedApplications = await Application.countDocuments({
      status: "rejected",
    });

    const closedApplications = await Application.countDocuments({
      status: "closed",
    });

    // RESPONSE
    res.json({
      success: true,

      users: {
        totalUsers,
        totalSeekers,
        totalEmployers,
        activeUsers,
        deletedUsers,
      },

      jobs: {
        totalJobs,
        activeJobs,
        closedJobs,
        deletedJobs,
      },

      applications: {
        totalApplications,
        pendingApplications,
        selectedApplications,
        rejectedApplications,
        closedApplications,
      },
    });
  } catch (err) {
    console.error("DASHBOARD STATS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to load dashboard stats",
    });
  }
};

//get all jobs
export const getAllJobsByStatus = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = {};

    // ✅ filter by status if provided
    if (status && ["open", "closed"].includes(status)) {
      filter.status = status;
    }

    // pagination
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const jobs = await Job.find(filter)
      .populate("postedBy", "name email role profilePhoto")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    const totalJobs = await Job.countDocuments(filter);

    res.json({
      totalJobs,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalJobs / limitNumber),
      pageSize: limitNumber,
      jobs,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
};
