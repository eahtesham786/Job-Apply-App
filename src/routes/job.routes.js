import express from "express";
import {
  getJobs,
  getCreateJob,
  createJob,
  getJobDetails,
  getUpdateJob,
  updateJob,
  deleteJob,
  getApplicants,
} from "../controllers/job.controller.js";

import { isAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// ✅ PUBLIC
router.get("/", getJobs);

// ✅ CREATE (MUST COME BEFORE :id)
router.get("/create", isAuth, getCreateJob);
router.post("/", isAuth, createJob);

// ✅ SPECIFIC ROUTES (MUST COME BEFORE :id)
router.get("/:id/update", isAuth, getUpdateJob);
router.post("/:id/update", isAuth, updateJob);
router.get("/:id/delete", isAuth, deleteJob);
router.get("/:id/applicants", isAuth, getApplicants);

// ✅ LAST — DYNAMIC ROUTE
router.get("/:id", getJobDetails);

export default router;
