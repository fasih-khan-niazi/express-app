exports.getAllProjects = (req, res) => {
  res.json({ message: "All projects retrieved" });
};

exports.getProjectById = (req, res) => {
  res.json({ message: `Project ${req.params.id} details` });
};

// controllers/projectController.js
exports.createProject = (req, res) => {
  res.json({ message: "Project created" });
};

exports.updateProject = (req, res) => {
  res.json({ message: `Project ${req.params.id} updated` });
};

exports.deleteProject = (req, res) => {
  res.json({ message: `Project ${req.params.id} deleted` });
};