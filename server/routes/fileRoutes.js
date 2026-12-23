
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadFile,
  getProjectFiles,
} = require("../controllers/fileController");

router.use(authMiddleware);

// Get project files
router.get("/", getProjectFiles);

// Upload a file
router.post("/upload", upload.single("file"), uploadFile);

module.exports = router;
