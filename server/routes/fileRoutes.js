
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


router.get("/", getProjectFiles);


router.post("/upload", upload.single("file"), uploadFile);


router.delete("/:fileId", deleteFile);

module.exports = router;
