const User = require("./User");

class Administrator extends User {
    constructor({
        administrator_id,
        department,
        ...userData
    }) {
        super(userData);

        this.administrator_id = administrator_id;
        this.department = department;
    }

    getAdministratorData() {
        return {
            ...this.getUserData(),
            administrator_id: this.administrator_id,
            department: this.department
        };
    }
}

module.exports = Administrator;