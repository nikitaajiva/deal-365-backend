const express = require("express");
const router = express.Router();
const {
  getAllProperties,
  getPropertyById,
  searchProperties,
  addProperty,
} = require("../controllers/propertyController");

// Route definitions
router.get("/", getAllProperties);
router.get("/search/query", searchProperties);
router.get("/:id", getPropertyById);
router.post("/", addProperty);

module.exports = router;
