const mongoose = require("mongoose");
const Category = require("../models/category");
const Subcategory = require("../models/subCategory");


// CREATE CATEGORY
const create = async (req, res) => {
    try {
        const { name, description } = req.body;

        // Validate name
        if (!name || typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category name is required",
                data: null
            });
        }

        // Validate description
        if (!description || typeof description !== "string" || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category description is required",
                data: null
            });
        }


        // Create category
        const category = await Category.create({
            name: name.trim(),
            description: description.trim(),

        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET ALL CATEGORIES
const getAll = async (req, res) => {
    try {
        const categories = await Category.find();

        return res.status(200).json({
            success: true,
            message: categories.length
                ? "Categories fetched successfully"
                : "No categories found",
            total: categories.length,
            data: categories
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET SINGLE CATEGORY
const getSingle = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID",
                data: null
            });
        }

        // Find category
        const category = await Category.findById(id);

        // Check category exists
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category fetched successfully",
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// UPDATE CATEGORY
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, image } = req.body;

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID",
                data: null
            });
        }

        // Check category exists
        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
                data: null
            });
        }

        // Validate name
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Category name cannot be empty",
                    data: null
                });
            }

            category.name = name.trim();
        }

        // Validate description
        if (description !== undefined) {
            if (
                typeof description !== "string" ||
                !description.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Category description cannot be empty",
                    data: null
                });
            }

            category.description = description.trim();
        }

        // Validate image
        if (image !== undefined) {
            if (typeof image !== "string" || !image.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Category image cannot be empty",
                    data: null
                });
            }

            category.image = image.trim();
        }

        // Save updated category
        await category.save();

        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: category
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// DELETE CATEGORY
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID",
                data: null
            });
        }

        // Find category
        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
                data: null
            });
        }

        // Check associated subcategories
        const hasSubcategories = await Subcategory.exists({
            category: category._id
        });

        if (hasSubcategories) {
            return res.status(400).json({
                success: false,
                message: "Delete its subcategories first",
                data: null
            });
        }

        // Delete category
        await category.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            data: category
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    create,
    getAll,
    getSingle,
    update,
    remove
};