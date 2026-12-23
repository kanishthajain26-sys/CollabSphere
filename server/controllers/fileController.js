
const File = require("../models/File");
const Project = require("../models/Project");
const path = require("path");
const fs = require("fs/promises");

async function uploadFile(req, res) {
  try {
    const { projectId } = req.body;

    if (!projectId) {
      return res.status(400).json({
        message: "Please select a project.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please select a file.",
      });
    }

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    const userId = req.user.id;

    const isOwner = project.owner.toString() === userId;

    const member = project.members.find(
      (item) => item.user.toString() === userId
    );

    if (!isOwner && !member) {
      return res.status(403).json({
        message: "You do not have access to this project.",
      });
    }

    if (member && member.role === "viewer") {
      return res.status(403).json({
        message: "Viewers cannot upload files.",
      });
    }

    const newFile = await File.create({
      originalName: path.basename(req.file.originalname),
      storedName: req.file.filename,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size,
      project: projectId,
      uploadedBy: userId,
    });

    const savedFile = await File.findById(newFile._id)
      .populate("uploadedBy", "name email");

    res.status(201).json({
      success: true,
      message: "File uploaded successfully.",
      file: savedFile,
    });
  } catch (error) {
    console.error("File upload error:", error);

    res.status(500).json({
      message: "Unable to upload file.",
    });
  }
}

async function getProjectFiles(req, res) {
  try {
    const { projectId } = req.query;

    if (!projectId) {
      return res.status(400).json({
        message: "Project ID is required.",
      });
    }

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    const userId = req.user.id;

    const isOwner = project.owner.toString() === userId;

    const isMember = project.members.some(
      (item) => item.user.toString() === userId
    );

    if (!isOwner && !isMember) {
      return res.status(403).json({
        message: "You do not have access to this project.",
      });
    }

    const files = await File.find({ project: projectId })
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      files,
    });
  } catch (error) {
    console.error("Get files error:", error);

    res.status(500).json({
      message: "Unable to fetch files.",
    });
  }
}

async function deleteFile(req, res) {
  try {
    const { fileId } = req.params;
    const userId = req.user.id;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({
        message: "File not found.",
      });
    }

    const project = await Project.findById(file.project);

    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    const isOwner = project.owner.toString() === userId;

    const isMember = project.members.some(
      (item) => item.user.toString() === userId
    );

    const isUploader = file.uploadedBy.toString() === userId;

    if ((!isOwner && !isMember) || (!isOwner && !isUploader)) {
      return res.status(403).json({
        message: "You do not have permission to delete this file.",
      });
    }

    const uploadsDirectory = path.resolve(__dirname, "../uploads");
    const actualFilePath = path.resolve(file.filePath);

    if (!actualFilePath.startsWith(uploadsDirectory + path.sep)) {
      return res.status(400).json({
        message: "Invalid file path.",
      });
    }

    try {
      await fs.unlink(actualFilePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    await File.findByIdAndDelete(fileId);

    return res.status(200).json({
      success: true,
      message: "File deleted successfully.",
    });
  } catch (error) {
    console.error("File delete error:", error);

    return res.status(500).json({
      message: "Unable to delete file.",
    });
  }
}

module.exports = {
  uploadFile,
  getProjectFiles,
  deleteFile,
};
