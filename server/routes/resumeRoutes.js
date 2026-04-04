import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  createResume,
  deleteResume,
  getPublicResumeById,
  getResumeById,
  updateResume,
} from "../controllers/resumeController.js";
import upload from "../configs/multer.js";

const resumeRouter = express.Router();

//create
resumeRouter.post("/create", protect, createResume);

// UPDATE
resumeRouter.put("/update", protect, upload.single("image"), updateResume);

// DELETE
resumeRouter.delete("/delete/:resumeId", protect, deleteResume);

// GET PRIVATE
resumeRouter.get("/get/:resumeId", protect, getResumeById);

// GET PUBLIC
resumeRouter.get("/public/:resumeId", getPublicResumeById);

export default resumeRouter;
