
const User = require("./User");

class Pharmacist extends User {
    constructor({
        pharmacist_id,
        branch_id,
        status = "pending",
        ...userData
    }) {
        super(userData);

        this.pharmacist_id = pharmacist_id;
        this.branch_id = branch_id;
        this.status = status;
    }

    getPharmacistData() {
        return {
            ...this.getUserData(),
            pharmacist_id: this.pharmacist_id,
            branch_id: this.branch_id,
            status: this.status
        };
    }
}

module.exports = Pharmacist;
