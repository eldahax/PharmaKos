
const {
    Customer: CustomerModel,
    User: UserModel
} = require("../Models");

const Customer = require("../../domain/Entity/Customer");

class CustomerRepository {
async create(customer) {
    const newCustomer = await CustomerModel.create({
        user_id: customer.user_id,
        address: customer.address
    });

    return await this.findById(newCustomer.customer_id);
}
    async findAll() {
        const customers = await CustomerModel.findAll({
            include: [{
                model: UserModel,
                as: "user"
            }]
        });

        return customers.map(customer =>
            new Customer({
                customer_id: customer.customer_id,
                user_id: customer.user_id,
                address: customer.address,
                first_name: customer.user.first_name,
                last_name: customer.user.last_name,
                email: customer.user.email,
                is_active: customer.user.is_active
            }).getCustomerData()
        );
    }

    async findById(id) {
        const customer = await CustomerModel.findByPk(id, {
            include: [{
                model: UserModel,
                as: "user"
            }]
        });

        if (!customer) {
            return null;
        }

        return new Customer({
            customer_id: customer.customer_id,
            user_id: customer.user_id,
            address: customer.address,
            first_name: customer.user.first_name,
            last_name: customer.user.last_name,
            email: customer.user.email,
            is_active: customer.user.is_active
        }).getCustomerData();
    }

  async update(id, data) {
    const customer = await CustomerModel.findByPk(id, {
        include: [{
            model: UserModel,
            as: "user"
        }]
    });

    if (!customer) {
        return null;
    }

    await customer.user.update({
        first_name: data.first_name ?? customer.user.first_name,
        last_name: data.last_name ?? customer.user.last_name,
        email: data.email ?? customer.user.email
    });

    await customer.update({
        address: data.address ?? customer.address
    });

    return await this.findById(id);
}

    async delete(id) {
        const customer = await CustomerModel.findByPk(id);

        if (!customer) {
            return false;
        }

        await customer.destroy();

        return {
            message: "Customer deleted successfully"
        };
    }
}

module.exports = CustomerRepository;
