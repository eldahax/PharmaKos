
const User = require("../../domain/Entity/User");
const UserRepository = require("../../infrastructure/Repositories/UserRepository");
const AuthService = require("../../infrastructure/Services/AuthService");

class UserService {
    constructor() {
        this.userRepository = new UserRepository();
        this.authService = new AuthService();
    }

    async register({ first_name, last_name, email, password }) {
        const existingUser = await this.userRepository.findByEmail(email);

        if (existingUser) {
            throw new Error("Email is already registered");
        }

        const password_hash = await this.authService.hashPassword(password);

        const user = new User({
            first_name,
            last_name,
            email,
            password_hash
        });

        const createdUser = await this.userRepository.create(user, "customer");

        return createdUser.getUserData();
    }

    async createUser(data, roleName) {
        const existingUser = await this.userRepository.findByEmail(data.email);

        if (existingUser) {
            throw new Error("Email is already registered");
        }

        const password_hash = await this.authService.hashPassword(data.password);

        const user = new User({
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            password_hash
        });

        return await this.userRepository.create(user, roleName);
    }
    
    async login(email, password) {
        if (!email || !password) {
            throw new Error("Email and password are required");
        }

        const user = await this.userRepository.findByEmail(email);

        if (!user || !user.is_active) {
            throw new Error("Invalid email or password");
        }

        const validPassword = await this.authService.comparePassword(
            password,
            user.password_hash
        );

        if (!validPassword) {
            throw new Error("Invalid email or password");
        }

        return {
            accessToken: this.authService.generateToken(user),
            refreshToken: this.authService.generateRefreshToken(user),
            user: user.getUserData()
        };
    }

    async getAllUsers() {
        const users = await this.userRepository.findAll();
        return users.map(user => user.getUserData());
    }

    async getUserById(id) {
        const user = await this.getUser(id);
        return user.getUserData();
    }

    async getProfile(id) {
        return this.getUserById(id);
    }

    async updateUser(id, data) {
        const user = await this.getUser(id);

        const updatedUser = new User({
            ...user,
            first_name: data.first_name ?? user.first_name,
            last_name: data.last_name ?? user.last_name,
            email: data.email ?? user.email
        });

        const result = await this.userRepository.update(id, {
            first_name: updatedUser.first_name,
            last_name: updatedUser.last_name,
            email: updatedUser.email
        });

        if (!result) {
            throw new Error("User not found");
        }

        return result.getUserData();
    }

    async deleteUser(id) {
        const deleted = await this.userRepository.delete(id);

        if (!deleted) {
            throw new Error("User not found");
        }

        return { message: "User deleted successfully" };
    }

    async getUser(id) {
        const user = await this.userRepository.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }

    async refresh(refreshToken) {
        if (!refreshToken) {
            throw new Error("Refresh token is required");
        }

        const decoded = this.authService.verifyRefreshToken(refreshToken);
        const user = await this.userRepository.findById(decoded.user_id);

        if (!user || !user.is_active) {
            throw new Error("Invalid refresh token");
        }

        return {
            accessToken: this.authService.generateToken(user)
        };
    }
}

module.exports = UserService;
