const express = require("express");
const router = express.Router();

const {
    create,
    getAll,
    getSingle,
    update,
    remove
} = require("../controllers/categoryController");

// Create category
router.post("/", create);

// Get all categories
router.get("/", getAll);

// Get single category
router.get("/:id", getSingle);

// Update category
router.put("/:id", update);

// Delete category
router.delete("/:id", remove);

module.exports = router;