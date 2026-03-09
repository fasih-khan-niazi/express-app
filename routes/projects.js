const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);

// Creator routes
router.post("/", authenticate, authorize("creator"), projectController.createProject);
router.put("/:id", authenticate, authorize("creator"), projectController.updateProject);
router.delete("/:id", authenticate, authorize("creator"), projectController.deleteProject);

// 🔑 MUST export the router, not controller!
module.exports = router;