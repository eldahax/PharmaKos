const Pharmacy = require("./Pharmacy");

class Branch {
    constructor({
        branch_id,
        branch_name,
        license,
        is_active = true,
        address,
        phone_number,
        license_image,
        pharmacy_id
    }) {
        this.branch_id = branch_id;
        this.branch_name = branch_name;
        this.license = license;
        this.is_active = is_active;
        this.address = address;
        this.phone_number = phone_number;
        this.license_image = license_image;
        this.pharmacy_id = pharmacy_id;
    }

    getBranchData() {
        return {
            branch_id: this.branch_id,
            branch_name: this.branch_name,
            license: this.license,
            is_active: this.is_active,
            address: this.address,
            phone_number: this.phone_number,
            license_image: this.license_image,
            pharmacy_id: this.pharmacy_id
        };
    }
}

module.exports = Branch;