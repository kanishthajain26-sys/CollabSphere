
const mongoose = require("mongoose");
const Message = require("../models/Message");
const Project = require("../models/Project");

// Check whether the logged-in user belongs to the project
async function getAccessibleProject(projectId, userId) {
  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return null;
  }

  return Project.findOne({
    _id: projectId,
    $or: [
      { owner: userId },
      { "members.user": userId },
    ],
  });
}

// Get project messages
const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const { projectId } = req.params;

    const project = await getAccessibleProject(projectId, userId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found or access denied.",
      });
    }

    const messages = await Message.find({
      project: projectId,
    })
      .populate("sender", "name email")
      .sort({ createdAt: 1 })
      .limit(100);

    return res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("GET MESSAGES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch messages.",
    });
  }
};

// Send a new project message
const sendMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const { projectId } = req.params;
    const { text } = req.body;

    const project = await getAccessibleProject(projectId, userId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found or access denied.",
      });
    }

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty.",
      });
    }

    if (text.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 2000 characters.",
      });
    }

    const message = await Message.create({
      project: projectId,
      sender: userId,
      text: text.trim(),
    });

    const savedMessage = await Message.findById(message._id)
      .populate("sender", "name email");

    return res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      savedMessage,
    });
  } catch (error) {
    console.error("SEND MESSAGE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send message.",
    });
  }
};

module.exports = {
  getMessages,
  sendMessage,
};
