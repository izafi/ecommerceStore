const express = require("express");

const router = express.Router();

const {
    create,
    getAll,
    getSingle,
    update,
    remove
} = require("../controllers/subCategoryController");

// Create subcategory
router.post("/", create);

// Get all subcategories
router.get("/", getAll);

// Get single subcategory
router.get("/:id", getSingle);

// Update subcategory
router.put("/:id", update);

// Delete subcategory
router.delete("/:id", remove);

module.exports = router;