
const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  addProjectMember,
  removeProjectMember,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createProject);
router.get("/", getProjects);

router.post("/:id/members", addProjectMember);
router.delete("/:id/members/:memberId", removeProjectMember);

router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

module.exports = router;
