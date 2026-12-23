
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  explainContent,
  generateDocs,
  generateReadme,
} = require("../controllers/geminiController");

router.use(authMiddleware);

router.post("/explain", explainContent);
router.post("/docs", generateDocs);
router.post("/readme", generateReadme);

module.exports = router;
