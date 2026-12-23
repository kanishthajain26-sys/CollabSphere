
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadFile,
  getProjectFiles,
  deleteFile,
} = require("../controllers/fileController");

router.use(authMiddleware);

// Get project files
router.get("/", getProjectFiles);

// Upload a file
router.post("/upload", upload.single("file"), uploadFile);

// Delete a file
router.delete("/:fileId", deleteFile);

module.exports = router;
