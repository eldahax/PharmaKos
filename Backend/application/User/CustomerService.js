
const Customer = require("../../domain/Entity/Customer");
const CustomerRepository = require("../../infrastructure/Repositories/CustomerRepository");
const UserService = require("../User/UserService");

class CustomerService {
    constructor() {
        this.customerRepository = new CustomerRepository();
        this.userService = new UserService();
    }

    async create(data) {
        if (!data.address) {
            throw new Error("Address is required");
        }

        const user = await this.userService.createUser(data, "customer");

        const customer = new Customer({
            user_id: user.user_id,
            address: data.address
        });

        return await this.customerRepository.create(customer);
    }

    async getAll() {
        return await this.customerRepository.findAll();
    }

    async getById(id) {
        const customer = await this.customerRepository.findById(id);

        if (!customer) {
            throw new Error("Customer not found");
        }

        return customer;
    }

   async update(id, data) {
    const customer = await this.customerRepository.findById(id);

    if (!customer) {
        throw new Error("Customer not found");
    }

    return await this.customerRepository.update(id, data);
}

    async delete(id) {
        const customer = await this.customerRepository.findById(id);

        if (!customer) {
            throw new Error("Customer not found");
        }

        return await this.customerRepository.delete(id);
    }
}

module.exports = CustomerService;
