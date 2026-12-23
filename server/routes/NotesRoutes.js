
const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

// Check whether user can access the project
async function getProjectAccess(projectId, userId) {
  const project = await Project.findById(projectId);

  if (!project) return null;

  if (project.owner.toString() === userId) {
    return { project, role: "owner" };
  }

  const member = project.members.find(
    (item) => item.user.toString() === userId
  );

  if (!member) return null;

  return { project, role: member.role };
}

// Get notes for a project
router.get("/", async (req, res) => {
  try {
    const { projectId } = req.query;

    if (!projectId) {
      return res.status(400).json({
        success: false,
        message: "Project ID is required",
      });
    }

    const access = await getProjectAccess(projectId, req.user.id);

    if (!access) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this project",
      });
    }

    const notes = await Note.find({ project: projectId })
      .populate("user", "name email")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Create a project note
router.post("/", async (req, res) => {
  try {
    const { title, content, projectId } = req.body;

    if (!title || !title.trim() || !projectId) {
      return res.status(400).json({
        success: false,
        message: "Title and project ID are required",
      });
    }

    const access = await getProjectAccess(projectId, req.user.id);

    if (!access) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this project",
      });
    }

    if (access.role === "viewer") {
      return res.status(403).json({
        success: false,
        message: "Viewers cannot create notes",
      });
    }

    const note = await Note.create({
      title: title.trim(),
      content: content || "",
      user: req.user.id,
      project: projectId,
    });

    res.status(201).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Update a project note
router.put("/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const access = await getProjectAccess(
      note.project.toString(),
      req.user.id
    );

    if (!access) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this project",
      });
    }

    if (access.role === "viewer") {
      return res.status(403).json({
        success: false,
        message: "Viewers cannot edit notes",
      });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty",
        });
      }
      note.title = title.trim();
    }

    if (content !== undefined) {
      note.content = content;
    }

    await note.save();

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Delete a project note
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const access = await getProjectAccess(
      note.project.toString(),
      req.user.id
    );

    if (!access) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this project",
      });
    }

    if (access.role === "viewer") {
      return res.status(403).json({
        success: false,
        message: "Viewers cannot delete notes",
      });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
