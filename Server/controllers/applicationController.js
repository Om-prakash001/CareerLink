import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";

// MY APPLICATIONS (Seeker only)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ seeker: req.user.id })
      .populate({
        path: "job",
        select: "title location salary postedBy experience",
        populate: {
          path: "postedBy",
          select: "name profilePhoto",
        },
      })
      .sort({ createdAt: -1 });

    const result = applications.map((app) => ({
      _id: app._id,

      //job info
      title: app.job?.title || app.jobTitle,
      location: app.job?.location || null,
      salary: app.job?.salary || null,
      experience: app.job?.experience || null,

      status: app.status,
      createdAt: app.createdAt,

      //employer info
      name: app.job?.postedBy?.name || app.companyName,
      profilePhoto: app.job?.postedBy?.profilePhoto || null,

      //flags for UI
      isJobDeleted: app.job?.isDeleted || false,
      isEmployerDeleted: app.isEmployerDeleted,
    }));

    res.json({
      applications: result,
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE APPLICATION STATUS (EMPLOYER)

export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { applicationId } = req.params;

    if (!["pending", "selected", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findById(applicationId)
    .populate("job");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if(!application.job) {
      return res.status(400).json({ message: "Job no longer exists" });
    }

    if (application.job.postedBy?.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

     if (application.job.isDeleted || application.job.status !== "open") {
      return res.status(400).json({ message: "Job is not active" });
    }
    if(application.isSeekerDeleted){
      return res.status(400).json({ message: "Seeker is deleted" });
    }
    if(application.isDeleted){
      return res.status(400).json({ message: "Application is deleted" });
    }

    if (application.status === "closed") {
      return res.status(400).json({ message: "Application is closed" });
    }
    
    // prevent changing finalize application
    if (["selected", "rejected"].includes(application.status)) {
      return res.status(400).json({
        message: "Finalized applications cannot be changed",
      });
    }
    
    application.status = status;
    application.seenByEmployer = true;

    await application.save();

    return res.json({
      success: true,
      message: "Status updated successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
