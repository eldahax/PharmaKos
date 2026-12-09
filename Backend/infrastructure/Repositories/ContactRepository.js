const { Contact: ContactModel } = require("../Models");
const Contact = require("../../domain/Entity/Contact");

class ContactRepository {
    async create(contact) {
        const newContact = await ContactModel.create({
            name: contact.name,
            email: contact.email,
            message: contact.message
        });

        return this.findById(newContact.contact_id);
    }

    async findAll() {
        const contacts = await ContactModel.findAll();

        return contacts.map(contact => new Contact({
            contact_id: contact.contact_id,
            name: contact.name,
            email: contact.email,
            message: contact.message
        }));
    }

    async findById(id) {
        const contact = await ContactModel.findByPk(id);

        if (!contact) return null;

        return new Contact({
            contact_id: contact.contact_id,
            name: contact.name,
            email: contact.email,
            message: contact.message
        });
    }

    async update(id, data) {
        const contact = await ContactModel.findByPk(id);

        if (!contact) return null;

        await contact.update(data);

        return this.findById(id);
    }

    async delete(id) {
        const contact = await ContactModel.findByPk(id);

        if (!contact) return false;

        await contact.destroy();

        return true;
    }
}

module.exports = ContactRepository;
