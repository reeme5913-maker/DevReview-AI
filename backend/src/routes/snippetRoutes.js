
const express = require("express");
const router = express.Router();

const { getSnippets } = require("../controllers/snippetController");

// GET all snippets
router.get("/", getSnippets);

module.exports = router;
