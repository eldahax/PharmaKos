
const CustomerService = require("../../application/User/CustomerService");

class CustomerController {
    constructor() {
        this.customerService = new CustomerService();
    }

    create = async (req, res) => {
        try {
            const customer = await this.customerService.create(req.body);

            res.status(201).json({
                message: "Customer created successfully",
                customer
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    };

    getAll = async (req, res) => {
        try {
            const customers = await this.customerService.getAll();

            res.status(200).json(customers);
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };

    getById = async (req, res) => {
        try {
            const customer = await this.customerService.getById(req.params.id);

            res.status(200).json(customer);
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };

    update = async (req, res) => {
        try {
            const customer = await this.customerService.update(
                req.params.id,
                req.body
            );

            res.status(200).json({
                message: "Customer updated successfully",
                customer
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    };

    delete = async (req, res) => {
        try {
            const result = await this.customerService.delete(req.params.id);

            res.status(200).json(result);
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };
}

module.exports = CustomerController;
