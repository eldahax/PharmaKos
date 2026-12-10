class Pharmacy {
    constructor({
        license_id,
        user_id,
        name,
        business_number,
        logo,
        location
    }) {
        this.license_id = license_id;
        this.user_id = user_id;
        this.name = name;
        this.business_number = business_number;
        this.logo = logo;
        this.location = location;
    }

    getPharmacyData() {
        return {
            license_id: this.license_id,
            user_id: this.user_id,
            name: this.name,
            business_number: this.business_number,
            logo: this.logo,
            location: this.location
        };
    }
}

module.exports = Pharmacy;
