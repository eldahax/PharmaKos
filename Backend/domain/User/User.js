class User {
    constructor({
        user_id,
        first_name,
        last_name,
        email,
        password_hash,
        is_active = true,
        roles = []
    }) {
        this.user_id = user_id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email;
        this.password_hash = password_hash;
        this.is_active = is_active;
        this.roles = roles.map(role =>
            typeof role === "string" ? role : role.role_name
        );
    }

    hasRole(role) {
        return this.roles.includes(role);
    }

  getUserData() {
    return {
        user_id: this.user_id,
        first_name: this.first_name,
        last_name: this.last_name,
        email: this.email,
        is_active: this.is_active,
        roles: this.roles
    };
}
}

module.exports = User;