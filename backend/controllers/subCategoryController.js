const mongoose = require("mongoose");

const Subcategory = require("../models/subCategory");
const Category = require("../models/category");
const Product = require("../models/products");

// CREATE SUBCATEGORY
const create = async (req, res) => {
    try {
        const { name, description, category } = req.body;

        // Validate required fields
        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subcategory name is required",
                data: null
            });
        }

        if (!category) {
            return res.status(400).json({
                success: false,
                message: "Category ID is required",
                data: null
            });
        }

        // Validate category ID
        if (!mongoose.Types.ObjectId.isValid(category)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID",
                data: null
            });
        }

        // Check category exists
        const existingCategory = await Category.findById(category);

        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
                data: null
            });
        }

        // Create subcategory
        const subcategory = await Subcategory.create({
            name: name.trim(),
            description,
            category
        });

        return res.status(201).json({
            success: true,
            message: "Subcategory created successfully",
            data: subcategory
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET ALL SUBCATEGORIES
const getAll = async (req, res) => {
    try {
        const { category } = req.query;

        let filter = {};

        // Optional category filter
        if (category) {

            if (!mongoose.Types.ObjectId.isValid(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                    data: null
                });
            }

            filter.category = category;
        }

        const subcategories = await Subcategory.find(filter)
            .populate("category");

        return res.status(200).json({
            success: true,
            message: "Subcategories fetched successfully",
            total: subcategories.length,
            data: subcategories
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET SINGLE SUBCATEGORY
const getSingle = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subcategory ID",
                data: null
            });
        }

        // Find subcategory
        const subcategory = await Subcategory.findById(id)
            .populate("category");

        // Check existence
        if (!subcategory) {
            return res.status(404).json({
                success: false,
                message: "Subcategory not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Subcategory fetched successfully",
            data: subcategory
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// UPDATE SUBCATEGORY
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, category } = req.body;

        // Validate subcategory ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subcategory ID",
                data: null
            });
        }

        // Check subcategory exists
        const subcategory = await Subcategory.findById(id);

        if (!subcategory) {
            return res.status(404).json({
                success: false,
                message: "Subcategory not found",
                data: null
            });
        }

        // Validate name if provided
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Subcategory name cannot be empty",
                    data: null
                });
            }

            subcategory.name = name.trim();
        }

        // Update description
        if (description !== undefined) {
            subcategory.description = description;
        }

        // Update category
        if (category !== undefined) {

            if (!mongoose.Types.ObjectId.isValid(category)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                    data: null
                });
            }

            const existingCategory = await Category.findById(category);

            if (!existingCategory) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found",
                    data: null
                });
            }

            const hasProducts = await Product.exists({
                subcategory: subcategory._id
            });

            if (
                subcategory.category.toString() !== category &&
                hasProducts
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Remove its products before changing category",
                    data: null
                });
            }

            subcategory.category = category;
        }

        await subcategory.save();

        return res.status(200).json({
            success: true,
            message: "Subcategory updated successfully",
            data: subcategory
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// DELETE SUBCATEGORY
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subcategory ID",
                data: null
            });
        }

        // Check subcategory exists
        const subcategory = await Subcategory.findById(id);

        if (!subcategory) {
            return res.status(404).json({
                success: false,
                message: "Subcategory not found",
                data: null
            });
        }

        // Check associated products
        const hasProducts = await Product.exists({
            subcategory: id
        });

        if (hasProducts) {
            return res.status(400).json({
                success: false,
                message: "Delete its products first",
                data: null
            });
        }

        await Subcategory.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Subcategory deleted successfully",
            data: subcategory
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