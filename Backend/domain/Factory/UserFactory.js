const Customer = require("../Entity/Customer");
const Pharmacist = require("../Entity/pharmacist");
const Administrator = require("../Entity/Administrator");
const PharmacyUser = require("../Entity/PharmacyUser");

class UserFactory {
    static createUser(role, data) {
        switch (role.toLowerCase()) {
            case "customer":
                return new Customer(data);

            case "pharmacist":
                return new Pharmacist(data);

            case "pharmacy":
                return new PharmacyUser(data);

            case "admin":
            case "administrator":
                return new Administrator(data);

            default:
                throw new Error("Invalid user role");
        }
    }
}

module.exports = UserFactory;