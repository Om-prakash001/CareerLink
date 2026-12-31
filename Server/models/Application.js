import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true,
    },

    seeker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // optional job-specific resume override
    resume: {
      type: String,
      default: "",
    },
    // snapshot fields
    applicantName: String,
    applicantEmail: String,
    jobTitle: String,
    companyName: String,

    status: {
      type: String,
      enum: ["pending", "selected", "rejected", "closed"],
      default: "pending",
    },
    //use when restore the user
    previousStatus: {
      type: String,
      enum: ["pending", "selected", "rejected", "closed"],
      default: null,
    },

    seenByEmployer: {
      type: Boolean,
      default: false,
    },
    isSeekerDeleted: {
      type: Boolean,
      default: false,
    },

    isEmployerDeleted: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Prevent duplicate applications
applicationSchema.index({ job: 1, seeker: 1 }, { unique: true });

// Optimize employer dashboard queries
applicationSchema.index({ job: 1, createdAt: -1 });

export default mongoose.model("Application", applicationSchema);
