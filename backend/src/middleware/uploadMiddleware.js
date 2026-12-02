
const multer = require("multer");

// Store uploaded files in memory
const storage = multer.memoryStorage();

// Allow only code files
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".html",
    ".css",
    ".json",
    ".py",
    ".java",
    ".cpp",
    ".c",
    ".php",
    ".sql"
  ];

  const fileName = file.originalname;
  const lastDotIndex = fileName.lastIndexOf(".");

  // Reject files without an extension
  if (lastDotIndex === -1) {
    return cb(new Error("File must have a valid extension"), false);
  }

  const extension = fileName
    .slice(lastDotIndex)
    .toLowerCase();

  // Check if extension is allowed
  if (allowedExtensions.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type"), false);
  }
};

// Configure Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1 * 1024 * 1024
  }
});

module.exports = upload;
    