const express = require("express");
const router = express.Router();

const {
    create,
    getAll,
    getById,
    update,
    remove
} = require("../controllers/productController");

// Create product
router.post("/", create);

// Get all products
router.get("/", getAll);

// Get single product
router.get("/:id", getById);

// Update product
router.put("/:id", update);

// Delete product
router.delete("/:id", remove);

module.exports = router;