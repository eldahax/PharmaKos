const {Category: CategoryModel} = require("../Models");
const Category = require("../../domain/Entity/Category");

class CategoryRepository {
    async create(category) {
        const newCategory = await CategoryModel.create(
            category.getCategoryData()
        );

        return new Category({
            id: newCategory.id,
            name: newCategory.name,
            description: newCategory.description
        }).getCategoryData();
    }

    async findAll() {
        const categories = await CategoryModel.findAll();

        return categories.map(category =>
            new Category({
                id: category.id,
                name: category.name,
                description: category.description
            }).getCategoryData()
        );
    }

    async findById(id) {
        const category = await CategoryModel.findByPk(id);

        if (!category) return null;

        return new Category({
            id: category.id,
            name: category.name,
            description: category.description
        }).getCategoryData();
    }

    async update(id, data) {
        const category = await CategoryModel.findByPk(id);

        if (!category) {
            throw new Error("Category not found");
        }

        await category.update({
            name: data.name ?? category.name,
            description: data.description ?? category.description
        });

        return await this.findById(id);
    }

    async delete(id) {
        const category = await CategoryModel.findByPk(id);

        if (!category) {
            throw new Error("Category not found");
        }

        await category.destroy();

        return {
            message: "Category deleted successfully"
        };
    }
}

module.exports = CategoryRepository;
