const CategoryService = require("../../application/Pharmacy/CategoryService");

class CategoryController {
    constructor() {
        this.categoryService = new CategoryService();
    }

    async create(req, res) {
        try {
            const category = await this.categoryService.create(req.body);

            return res.status(201).json({
                message: "Category created successfully",
                data: category
            });
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const categories = await this.categoryService.getAll();

            return res.status(200).json({
                data: categories
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const category = await this.categoryService.getById(req.params.id);

            return res.status(200).json({
                data: category
            });
        } catch (error) {
            return res.status(
                error.message === "Category not found" ? 404 : 500
            ).json({
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const category = await this.categoryService.update(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                message: "Category updated successfully",
                data: category
            });
        } catch (error) {
            const status = error.message === "Category not found" ? 404 : 400;

            return res.status(status).json({
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const result = await this.categoryService.delete(req.params.id);

            return res.status(200).json(result);
        } catch (error) {
            const status = error.message === "Category not found" ? 404 : 400;

            return res.status(status).json({
                message: error.message
            });
        }
    }
}

module.exports = new CategoryController();
