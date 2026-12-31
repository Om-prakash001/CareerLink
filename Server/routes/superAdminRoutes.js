import express from "express";
import {
  deleteUser,
  getAllApplications,
  getAllEmployers,
  getAllJobsByStatus,
  getAllSeekers,
  getDashboardStats,
  restoreUser,
} from "../controllers/superAdminController.js";
import { protect, isSuperAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/dashboard", protect, isSuperAdmin, getDashboardStats);

router.get("/seekers", protect, isSuperAdmin, getAllSeekers);

router.get("/employers", protect, isSuperAdmin, getAllEmployers);

router.get("/applications", protect, isSuperAdmin, getAllApplications);

router.delete("/user/:id", protect, isSuperAdmin, deleteUser);

router.put("/user/restore/:id", protect, isSuperAdmin, restoreUser);


router.get("/jobs", protect, isSuperAdmin, getAllJobsByStatus);

export default router;
