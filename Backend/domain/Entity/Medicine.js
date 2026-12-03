const Category = require("./Category");

class Medicine {
    constructor({
        medicine_id,
        name,
        miligrams,
        description,
        category_id
    }) {
        this.medicine_id = medicine_id;
        this.name = name;
        this.miligrams = miligrams;
        this.description = description;
        this.category_id = category_id;
    }

    getMedicineData() {
        return {
            medicine_id: this.medicine_id,
            name: this.name,
            miligrams: this.miligrams,
            description: this.description,
            category_id: this.category_id
        };
    }
}

module.exports = Medicine;