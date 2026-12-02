const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthService {
    constructor() {
        this.jwtSecret = process.env.JWT_SECRET;
        this.refreshSecret = process.env.JWT_REFRESH_SECRET;

        this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || "15m";
        this.refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "7d";

        if (!this.jwtSecret || !this.refreshSecret) {
            throw new Error("JWT secrets are not set");
        }
    }

    hashPassword(password) {
        return bcrypt.hash(password, 10);
    }

    comparePassword(password, hash) {
        return bcrypt.compare(password, hash);
    }

    generateToken(user) {
        return jwt.sign(
            { user_id: user.user_id, roles: user.roles },
            this.jwtSecret,
            { expiresIn: this.jwtExpiresIn }
        );
    }

    generateRefreshToken(user) {
        return jwt.sign(
            { user_id: user.user_id },
            this.refreshSecret,
            { expiresIn: this.refreshExpiresIn }
        );
    }

    verifyToken(token) {
        return jwt.verify(token, this.jwtSecret);
    }

    verifyRefreshToken(token) {
        return jwt.verify(token, this.refreshSecret);
    }
}

module.exports = AuthService;