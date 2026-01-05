import { Router, Request, Response } from "express";
import { uploads } from "../middleware/upload.js";

const router = Router();

// Single file upload
router.post(
  "/single",
  uploads.single("file"),
  (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const file = req.file as Express.MulterS3.File;

      res.json({
        message: "File uploaded successfully",
        file: {
          originalName: file.originalname,
          key: file.key,
          location: file.location,
          size: file.size,
          mimetype: file.mimetype,
        },
      });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to upload file" });
    }
  }
);

// Multiple files upload (up to 10 files)
router.post(
  "/multiple",
  uploads.array("files", 10),
  (req: Request, res: Response) => {
    try {
      if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      const files = req.files as Express.MulterS3.File[];

      const uploadedFiles = files.map((file) => ({
        originalName: file.originalname,
        key: file.key,
        location: file.location,
        size: file.size,
        mimetype: file.mimetype,
      }));

      res.json({
        message: "Files uploaded successfully",
        files: uploadedFiles,
      });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to upload files" });
    }
  }
);

export default router;
