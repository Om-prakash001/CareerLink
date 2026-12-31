import Job from "../models/Job.js";
import Application from "../models/Application.js";
import User from "../models/User.js";

// CREATE JOB (Employer only)
export const createJob = async (req, res) => {
  try {
    const { title, description, location, salary, skills, experience } =
      req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "employer") {
      return res.status(403).json({ message: "Only employers can post jobs" });
    }

    if (user.isDeleted) {
      return res.status(403).json({ message: "Account is deleted" });
    }

    const job = await Job.create({
      title,
      description,
      location,
      salary,
      experience,
      skills: Array.isArray(skills)
        ? skills
        : skills
          ? skills
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
      postedBy: req.user.id,

      status: "open",
      isDeleted: false,
    });

    res.status(201).json({ message: "Job created", job });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// GET ALL JOBS
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "open", isDeleted: false })
      .populate("postedBy", "name email profilePhoto")
      .sort({ createdAt: -1 });

    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// APPLY JOB (Seeker only)
export const applyToJob = async (req, res) => {
  try {
    const jobId = req.params.jobId; // FIXED
    const seekerId = req.user.id;

    const job = await Job.findById(jobId).populate("postedBy", "name");
    if (!job) return res.status(404).json({ message: "Job not found" });

    // prevent applying to closed or deleted jobs
    if (job.status !== "open" || job.isDeleted) {
      return res.status(400).json({ message: "Job is not available" });
    }

    // prevent self-apply
    if (job.postedBy.toString() === seekerId.toString()) {
      return res.status(400).json({ message: "Cannot apply to your own job" });
    }

    const seeker = await User.findById(seekerId);
    if (!seeker) return res.status(404).json({ message: "User not found" });

    // only seekers can apply
    if (seeker.role !== "seeker") {
      return res.status(403).json({ message: "Only seekers can apply" });
    }

    // prevent deleted seekers from applying
    if (seeker.isDeleted) {
      return res.status(403).json({ message: "Account is deleted" });
    }

    if (!seeker.resume) {
      return res.status(400).json({
        message: "Please upload your resume before applying",
      });
    }

    const existing = await Application.findOne({
      job: jobId,
      seeker: seekerId,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      job: jobId,
      seeker: seekerId,
      resume: seeker.resume,

      // snapshot fields
      applicantName: seeker.name,
      applicantEmail: seeker.email,
      jobTitle: job.title,
      companyName: job.postedBy?.name || "Unknown Company",
      status: "pending",
    });

    return res.status(200).json({
      success: true,
      message: "Applied successfully",
      application,
    });
  } catch (err) {
    console.error("APPLY ERROR:", err);
    return res.status(500).json({
      message: "Server error",
      error: "Server Error", // helpful for debugging
    });
  }
};

// GET EMPLOYER APPLICATIONS (Employer only)
export const getEmployerApplications = async (req, res) => {
  try {
    // 1. Get employer jobs
    const jobs = await Job.find({
      postedBy: req.user.id,
      isDeleted: false,
      status: "open",
    })
      .select("title")
      .lean();

    // 2. Get job ids
    const jobIds = jobs.map((job) => job._id);

    // 3. Get all applications
    const applications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("seeker", "name email resume")
      .sort({ createdAt: -1 })
      .lean();

    // 4. group applications by job
    const result = jobs.map((job) => {
      const jobApplications = applications.filter(
        (app) => app.job.toString() === job._id.toString(),
      );

      return {
        jobId: job._id,
        title: job.title,
        totalApplicants: jobApplications.length,
        applicants: jobApplications.map((app) => ({
          applicationId: app._id,
          name: app.seeker?.name || app.applicantName || "Unknown",
          email: app.seeker?.email || app.applicantEmail || "N/A",
          resume: app.seeker?.resume || app.resume,

          status: app.status,
          appliedAt: app.createdAt,

          isSeekerDeleted: app.isSeekerDeleted,
        })),
      };
    });

    res.status(200).json({
      success: true,
      jobs: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to load applications",
      error: "Server Error",
    });
  }
};

// DELETE JOB (Employer only)

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.isDeleted) {
      return res.status(400).json({ message: "Job already deleted" });
    }

    const userId = req.user.id.toString();

    // 🔐 ownership check (or superadmin)
    if (req.user.role !== "superadmin" && job.postedBy.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    // Soft delete the job
    job.isDeleted = true;
    job.status = "closed";
    job.closedAt = new Date();
    await job.save();

    // soft delete related applications
    await Application.updateMany({ job: job._id }, [
      {
        $set: {
          previousStatus: {
            $cond: [
              {
                $or: [
                  { $eq: ["$previousStatus", null] },
                  { $eq: ["$previousStatus", "null"] }, // 🔥 important fix
                ],
              },
              "$status",
              "$previousStatus",
            ],
          },
          isDeleted: true,
          status: "closed",
        },
      },
    ]);

    return res.status(200).json({
      message: "Job deleted successfully(soft delete)",
    });
  } catch (err) {
    console.error("DELETE JOB ERROR:", err);
    return res.status(500).json({
      message: "Server error",
      error: "Server Error",
    });
  }
};

// restore a job
export const restoreJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("postedBy");

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (!job.isDeleted) {
      return res.status(400).json({ message: "Job is not deleted" });
    }
    if (job.postedBy?.isDeleted) {
      return res.status(404).json({ message: "Employer already deleted" });
    }

    const userId = req.user.id.toString();

    // 🔐 ownership check (or superadmin)
    if (
      req.user.role !== "superadmin" &&
      job.postedBy._id.toString() !== userId
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    // Soft delete the job
    job.isDeleted = false;
    job.status = "open";
    job.closedAt = null;
    await job.save();

    // restore application
    await Application.updateMany({ job: job._id }, [
      {
        $set: {
          status: {
            $cond: [
              {
                $or: [
                  { $eq: ["$previousStatus", null] },
                  { $eq: ["$previousStatus", "null"] },
                ],
              },
              "pending",
              "$previousStatus",
            ],
          },

          previousStatus: null, // 🔥 IMPORTANT
          isDeleted: false, // 🔥 IMPORTANT
        },
      },
    ]);

    return res.status(200).json({
      message: "Job restored successfully",
    });
  } catch (err) {
    console.error("RESTORE JOB ERROR:", err);
    return res.status(500).json({
      message: "Server error",
      error: "Server Error",
    });
  }
};

// GET JOB BY ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name email profilePhoto",
      { isDeleted: false },
    );

    if (!job || job.isDeleted || job.status !== "open") {
      return res.status(404).json({ message: "Job not found" });
    }
    // if Employer deleted
    if (!job.postedBy) {
      return res.status(404).json({ message: "Company no longer available" });
    }

    res.json({ job });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// get employer jobs (employer only)
export const getEmployerJobs = async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const { status } = req.query;

    const filter = {
      postedBy: req.user.id,
    };

    // open
    if (status === "open") {
      filter.status = "open";
      filter.isDeleted = false;
    }

    // closed
    if (status === "closed") {
      filter.status = "closed";
    }
    const jobs = await Job.find(filter).sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("GET EMPLOYER JOBS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Update jobs (Employer only)
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.isDeleted || job.status === "closed") {
      return res
        .status(404)
        .json({ message: "Job is Closed, Update possible after Reopen" });
    }

    const userId = req.user.id.toString();

    if (job.postedBy.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const { title, description, location, salary, experience, skills } =
      req.body;

    if (title) job.title = title;
    if (description) job.description = description;
    if (location) job.location = location;
    if (salary) job.salary = salary;
    if (experience) job.experience = experience;

    // 🔥 SAFE SKILLS HANDLING
    if (skills) {
      job.skills = Array.isArray(skills)
        ? skills
        : typeof skills === "string"
          ? skills
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : job.skills;
    }

    const updatedJob = await job.save();

    return res.status(200).json({
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (err) {
    console.error("UPDATE JOB ERROR:", err);
    return res.status(500).json({
      message: "Server error",
      error: "Server Error",
    });
  }
};
