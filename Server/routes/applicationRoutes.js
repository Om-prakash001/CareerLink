import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { isEmployer, isSeeker } from "../middleware/auth.js";

import {
  
  getMyApplications,
  
  updateApplicationStatus,
} from "../controllers/applicationController.js";

const router = express.Router();





// Get my applications (ONLY SEEKER)
router.get(
  "/me",
  authMiddleware,
  isSeeker,
  getMyApplications
);



// Update application status (ONLY EMPLOYER)
router.patch(
  "/:applicationId/status",
  authMiddleware,
  isEmployer,
  updateApplicationStatus
);

export default router;