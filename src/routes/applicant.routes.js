import express from "express";
import { getApply, postApply } from "../controllers/applicant.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import { sendMail } from "../middlewares/mail.middleware.js";

const router = express.Router();

// SHOW APPLY FORM
router.get("/apply/:id", getApply);

// SUBMIT APPLICATION (with resume upload)
router.post("/apply/:id", upload.single("resume"),sendMail, postApply);

export default router;
