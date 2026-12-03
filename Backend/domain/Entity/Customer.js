const User = require("./User");

class Customer extends User {
    constructor({
        customer_id,
        address,
        ...userData
    }) {
        super(userData);

        this.customer_id = customer_id;
        this.address = address;
    }

    getCustomerData() {
        return {
            ...this.getUserData(),
            customer_id: this.customer_id,
            address: this.address
        };
    }
}

module.exports = Customer;