const User = require("../../domain/Entity/User");
const Pharmacist = require("../../domain/Entity/pharmacist");
const UserRepository = require("../../infrastructure/Repositories/UserRepository");
const PharmacistRepository = require("../../infrastructure/Repositories/PharmacistRepository");
const AuthService = require("../../infrastructure/Services/AuthService");

class PharmacistService {
    constructor() {
        this.userRepository = new UserRepository();
        this.pharmacistRepository = new PharmacistRepository();
        this.authService = new AuthService();
    }

    async create(data) {
        const existingUser = await this.userRepository.findByEmail(data.email);

        if (existingUser) {
            throw new Error("Email is already registered");
        }

        const password_hash = await this.authService.hashPassword(data.password);

        const user = new User({
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            password_hash,
            is_active: data.is_active
        });

        const pharmacist = new Pharmacist({
            ...user,
            status: data.status || "pending"
        });

        return await this.pharmacistRepository.create(user, pharmacist);
    }

    async getAll() {
        return await this.pharmacistRepository.findAll();
    }

    async getById(id) {
        const pharmacist = await this.pharmacistRepository.findById(id);

        if (!pharmacist) {
            throw new Error("Pharmacist not found");
        }

        return pharmacist;
    }

    async update(id, data) {
        const pharmacist = await this.pharmacistRepository.findById(id);

        if (!pharmacist) {
            throw new Error("Pharmacist not found");
        }

        if (data.email && data.email !== pharmacist.email) {
            const existingUser = await this.userRepository.findByEmail(data.email);

            if (existingUser) {
                throw new Error("Email is already registered");
            }
        }

        if (data.password) {
            data.password_hash = await this.authService.hashPassword(data.password);
        }

        return await this.pharmacistRepository.update(id, data);
    }

    async delete(id) {
        const pharmacist = await this.pharmacistRepository.findById(id);

        if (!pharmacist) {
            throw new Error("Pharmacist not found");
        }

        return await this.pharmacistRepository.delete(id);
    }
}

module.exports = PharmacistService;