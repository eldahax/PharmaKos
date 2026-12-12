const {Medicine: MedicineModel,Category: CategoryModel} = require("../Models");
const Medicine = require("../../domain/Entity/Medicine");

class MedicineRepository {
    async create(medicine) {
        const newMedicine = await MedicineModel.create(
            medicine.getMedicineData()
        );

        return await this.findById(newMedicine.medicine_id);
    }

    async findAll() {
        const medicines = await MedicineModel.findAll({
            include: [{
                model: CategoryModel,
                as: "category"
            }]
        });

        return medicines.map(medicine => ({
            ...new Medicine({
                medicine_id: medicine.medicine_id,
                name: medicine.name,
                miligrams: medicine.miligrams,
                description: medicine.description,
                category_id: medicine.category_id,
                category_name:medicine.category_name
            }).getMedicineData(),
            category: medicine.category
                ? medicine.category.get({ plain: true })
                : null
        }));
    }

    async findById(id) {
        const medicine = await MedicineModel.findByPk(id, {
            include: [{
                model: CategoryModel,
                as: "category"
            }]
        });

        if (!medicine) return null;

        return {
            ...new Medicine({
                medicine_id: medicine.medicine_id,
                name: medicine.name,
                miligrams: medicine.miligrams,
                description: medicine.description,
                category_id: medicine.category_id
            }).getMedicineData(),
            category: medicine.category
                ? medicine.category.get({ plain: true })
                : null
        };
    }

    async update(id, data) {
        const medicine = await MedicineModel.findByPk(id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        await medicine.update(data);

        return await this.findById(id);
    }

    async delete(id) {
        const medicine = await MedicineModel.findByPk(id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        await medicine.destroy();

        return {
            message: "Medicine deleted successfully"
        };
    }
}

module.exports = MedicineRepository;
