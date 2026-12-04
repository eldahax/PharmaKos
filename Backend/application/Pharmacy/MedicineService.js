
const Medicine = require("../../domain/Entity/Medicine");
const MedicineRepository = require("../../infrastructure/Repositories/MedicineRepository");
const CategoryRepository = require("../../infrastructure/Repositories/CategoryRepository");

class MedicineService {
    constructor() {
        this.medicineRepository = new MedicineRepository();
        this.categoryRepository = new CategoryRepository();
    }

    async create(data) {
        const category = await this.categoryRepository.findById(data.category_id);

        if (!category) {
            throw new Error("Category not found");
        }

        const medicine = new Medicine({
            name: data.name,
            miligrams: data.miligrams,
            description: data.description,
            category_id: data.category_id
        });

        return await this.medicineRepository.create(medicine);
    }

    async getAll() {
        return await this.medicineRepository.findAll();
    }

    async getById(id) {
        const medicine = await this.medicineRepository.findById(id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        return medicine;
    }

    async update(id, data) {
        const medicine = await this.medicineRepository.findById(id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        if (data.category_id !== undefined) {
            const category = await this.categoryRepository.findById(data.category_id);

            if (!category) {
                throw new Error("Category not found");
            }
        }

        const updatedData = {
            name: data.name ?? medicine.name,
            miligrams: data.miligrams ?? medicine.miligrams,
            description: data.description ?? medicine.description,
            category_id: data.category_id ?? medicine.category_id
        };

        return await this.medicineRepository.update(id, updatedData);
    }

    async delete(id) {
        const medicine = await this.medicineRepository.findById(id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        return await this.medicineRepository.delete(id);
    }
}

module.exports = MedicineService;
