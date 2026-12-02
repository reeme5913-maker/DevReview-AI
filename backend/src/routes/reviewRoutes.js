const express = require("express");
const router = express.Router();

const { reviewCode } = require("../controllers/reviewController");

// POST /api/review
router.post("/", reviewCode);

module.exports = router;
