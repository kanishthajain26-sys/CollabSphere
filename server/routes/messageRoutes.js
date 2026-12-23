
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getMessages,
  sendMessage,
} = require("../controllers/messageController");

router.use(authMiddleware);


router.get("/:projectId", getMessages);


router.post("/:projectId", sendMessage);

module.exports = router;
