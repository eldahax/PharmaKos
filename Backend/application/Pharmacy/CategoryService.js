const Category = require("../../domain/Entity/Category");
const CategoryRepository = require("../../infrastructure/Repositories/CategoryRepository");

class CategoryService {
    constructor() {
        this.categoryRepository = new CategoryRepository();
    }

    async create(data) {
        const category = new Category({
            name: data.name,
            description: data.description
        });

        return await this.categoryRepository.create(category);
    }

    async getAll() {
        return await this.categoryRepository.findAll();
    }

    async getById(id) {
        const category = await this.categoryRepository.findById(id);

        if (!category) {
            throw new Error("Category not found");
        }

        return category;
    }

    async update(id, data) {
        const category = await this.categoryRepository.findById(id);

        if (!category) {
            throw new Error("Category not found");
        }

        return await this.categoryRepository.update(id, data);
    }

    async delete(id) {
        const category = await this.categoryRepository.findById(id);

        if (!category) {
            throw new Error("Category not found");
        }

        return await this.categoryRepository.delete(id);
    }
}

module.exports = CategoryService;
