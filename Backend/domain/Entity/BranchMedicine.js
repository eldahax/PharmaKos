class BranchMedicine {
    constructor({
        branch_medicine_id,
        branch_id,
        medicine_id,
        quantity = 0,
        price,
        is_available = true
    }) {
        this.branch_medicine_id = branch_medicine_id;
        this.branch_id = branch_id;
        this.medicine_id = medicine_id;
        this.quantity = quantity;
        this.price = price;
        this.is_available = is_available;
    }

    getBranchMedicineData() {
        return {
            branch_medicine_id: this.branch_medicine_id,
            branch_id: this.branch_id,
            medicine_id: this.medicine_id,
            quantity: this.quantity,
            price: this.price,
            is_available: this.is_available
        };
    }
}

module.exports = BranchMedicine;