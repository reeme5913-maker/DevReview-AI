
const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getSnippets,
  getSnippetById,
  uploadSnippet
} = require("../controllers/snippetController");

const upload = require("../middleware/uploadMiddleware");

// GET all snippets
router.get("/", getSnippets);

// GET a single snippet by ID
router.get("/:id", getSnippetById);

// POST - Upload a new snippet
router.post("/", (req, res, next) => {
  upload.single("codeFile")(req, res, (error) => {
    if (error) {
      if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
          error.status = 400;
        }
      } else {
        error.status = 400;
      }

      return next(error);
    }

    next();
  });
}, uploadSnippet);

module.exports = router;
