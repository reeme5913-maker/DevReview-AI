
const Snippet = require("../models/Snippet");
const mongoose = require("mongoose");

// Get all snippets
const getSnippets = async (req, res) => {
  try {
    const snippets = await Snippet.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Snippets retrieved successfully",
      data: snippets
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve snippets",
      error: error.message
    });
  }
};

// Get a single snippet by ID
const getSnippetById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid snippet ID"
      });
    }

    const snippet = await Snippet.findById(req.params.id);

    if (!snippet) {
      return res.status(404).json({
        success: false,
        message: "Snippet not found"
      });
    }
    res.status(200).json({
      success: true,
      message: "Snippet retrieved successfully",
      data: snippet
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve snippet",
      error: error.message
    });
  }
};

// Upload a new snippet
const uploadSnippet = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a code file"
      });
    }

    const { title, language } = req.body;

    if (!title || !language) {
      return res.status(400).json({
        success: false,
        message: "Title and language are required"
      });
    }

    const newSnippet = await Snippet.create({
      title: title,
      code: req.file.buffer.toString("utf-8"),
      language: language
    });

    res.status(201).json({
      success: true,
      message: "Snippet uploaded successfully",
      data: newSnippet
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to upload snippet",
      error: error.message
    });
  }
};

module.exports = {
  getSnippets,
  getSnippetById,
  uploadSnippet
};
