
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getMessages,
  sendMessage,
} = require("../controllers/messageController");

router.use(authMiddleware);

// Get messages of a project
router.get("/:projectId", getMessages);

// Send message to a project
router.post("/:projectId", sendMessage);

module.exports = router;
