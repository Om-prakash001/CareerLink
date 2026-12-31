import express from "express";
import {
  createJob,
  getAllJobs,
  getEmployerJobs,
  deleteJob,
  applyToJob,

  getJobById,
  getEmployerApplications,
  
  updateJob,
  restoreJob,
} from "../controllers/jobController.js";

import { protect, isEmployer, isSeeker } from "../middleware/auth.js";
import { canManageJob } from "../middleware/role.js";

const router = express.Router();

// =========================
// PUBLIC ROUTES
// =========================
router.get("/all", getAllJobs);



router.post("/:jobId/apply", protect, isSeeker, applyToJob);

// =========================
// EMPLOYER ROUTES
// =========================
router.post("/", protect, isEmployer, createJob);

//router.get("/employer", protect, isEmployer, getEmployerJobs);

router.get(
  "/employer/applications",
  protect,
  isEmployer,
  getEmployerApplications
);


router.delete("/:id", protect, canManageJob, deleteJob);

router.put("/restore/:id", protect, canManageJob, restoreJob);

router.put("/:id", protect, isEmployer, updateJob);

// =========================
// PUBLIC (ALWAYS LAST)
// =========================
router.get("/:id", getJobById);
// get admin jobs (for dashboard stats)
router.get("/employer/jobs", protect, isEmployer, getEmployerJobs);
export default router;