
const getSnippets = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Snippets retrieved successfully",
    data: []
  });
};

module.exports = {
  getSnippets
};
