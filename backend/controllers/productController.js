const mongoose = require("mongoose");

const Product = require("../models/products");
const Category = require("../models/category");
const Subcategory = require("../models/subCategory");


// CREATE PRODUCT
const create = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            stock,
            image,
            category,
            subcategory
        } = req.body;

        // Validate required fields
        if (!name || typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Product name is required",
                data: null
            });
        }

        if (price === undefined || price === null || price === "") {
            return res.status(400).json({
                success: false,
                message: "Product price is required",
                data: null
            });
        }

        if (stock === undefined || stock === null || stock === "") {
            return res.status(400).json({
                success: false,
                message: "Product stock is required",
                data: null
            });
        }

        if (!category || !subcategory) {
            return res.status(400).json({
                success: false,
                message: "Category and subcategory are required",
                data: null
            });
        }

        // Validate price
        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Price must be a valid non-negative number",
                data: null
            });
        }

        // Validate stock
        if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({
                success: false,
                message: "Stock must be a valid non-negative integer",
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

        // Validate subcategory ID
        if (!mongoose.Types.ObjectId.isValid(subcategory)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subcategory ID",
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

        // Check subcategory exists
        const existingSubcategory = await Subcategory.findById(subcategory);

        if (!existingSubcategory) {
            return res.status(404).json({
                success: false,
                message: "Subcategory not found",
                data: null
            });
        }

        // Check category and subcategory relationship
        if (existingSubcategory.category.toString() !== category) {
            return res.status(400).json({
                success: false,
                message: "Subcategory does not belong to this category",
                data: null
            });
        }

        // Create product
        const product = await Product.create({
            name: name.trim(),
            description,
            price: Number(price),
            stock: Number(stock),
            image,
            category,
            subcategory
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET ALL PRODUCTS
const getAll = async (req, res) => {
    try {
        const products = await Product.find()
            .populate("category")
            .populate("subcategory");

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            total: products.length,
            data: products
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// GET SINGLE PRODUCT
const getById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate product ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
                data: null
            });
        }

        // Find product
        const product = await Product.findById(id)
            .populate("category")
            .populate("subcategory");

        // Check product exists
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            data: product
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// UPDATE PRODUCT
const update = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            description,
            price,
            stock,
            image,
            category,
            subcategory
        } = req.body;

        // Validate product ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
                data: null
            });
        }

        // Find product
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
                data: null
            });
        }

        // Validate name
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Product name cannot be empty",
                    data: null
                });
            }

            product.name = name.trim();
        }

        // Validate price
        if (price !== undefined) {
            if (
                price === null ||
                price === "" ||
                !Number.isFinite(Number(price)) ||
                Number(price) < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Price must be a valid non-negative number",
                    data: null
                });
            }

            product.price = Number(price);
        }

        // Validate stock
        if (stock !== undefined) {
            if (
                stock === null ||
                stock === "" ||
                !Number.isInteger(Number(stock)) ||
                Number(stock) < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Stock must be a valid non-negative integer",
                    data: null
                });
            }

            product.stock = Number(stock);
        }

        // Update description
        if (description !== undefined) {
            product.description = description;
        }

        // Update image
        if (image !== undefined) {
            product.image = image;
        }

        // Validate category and subcategory
        if (category !== undefined || subcategory !== undefined) {

            const categoryId = category !== undefined
                ? category
                : product.category.toString();

            const subcategoryId = subcategory !== undefined
                ? subcategory
                : product.subcategory.toString();

            // Validate category ID
            if (!mongoose.Types.ObjectId.isValid(categoryId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                    data: null
                });
            }

            // Validate subcategory ID
            if (!mongoose.Types.ObjectId.isValid(subcategoryId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid subcategory ID",
                    data: null
                });
            }

            // Check category exists
            const existingCategory = await Category.findById(categoryId);

            if (!existingCategory) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found",
                    data: null
                });
            }

            // Check subcategory exists
            const existingSubcategory = await Subcategory.findById(subcategoryId);

            if (!existingSubcategory) {
                return res.status(404).json({
                    success: false,
                    message: "Subcategory not found",
                    data: null
                });
            }

            // Check relationship
            if (existingSubcategory.category.toString() !== categoryId) {
                return res.status(400).json({
                    success: false,
                    message: "Subcategory does not belong to this category",
                    data: null
                });
            }

            product.category = categoryId;
            product.subcategory = subcategoryId;
        }

        // Save updated product
        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


// DELETE PRODUCT
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate product ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
                data: null
            });
        }

        // Find product
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
                data: null
            });
        }

        // Delete product
        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: product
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
    getById,
    update,
    remove
};