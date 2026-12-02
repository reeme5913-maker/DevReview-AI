const { analyzeCode } = require("../services/analyzer");

const reviewCode = (req, res) => {
  const { title, code } = req.body || {};

  if (!code || typeof code !== "string" || !code.trim()) {
    return res.status(400).json({
      success: false,
      message: "Field 'code' is required",
    });
  }

  const result = analyzeCode(code, title || "snippet");

  res.status(200).json({
    success: true,
    message: "Code review completed",
    data: result,
  });
};

module.exports = {
  reviewCode,
};
