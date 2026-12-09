const ContactCrud = require("../../application/UserResponsibilities/ContactService");

class ContactController {
    constructor() {
        this.contactCrud = new ContactCrud();
    }

    createContact = async (req, res) => {
        try {
            const contact = await this.contactCrud.createContact(req.body);

            res.status(201).json({
                message: "Contact created successfully",
                contact
            });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    getAllContacts = async (req, res) => {
        try {
            const contacts = await this.contactCrud.getAllContacts();

            res.status(200).json(contacts);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    getContactById = async (req, res) => {
        try {
            const contact = await this.contactCrud.getContactById(req.params.id);

            res.status(200).json(contact);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };

    updateContact = async (req, res) => {
        try {
            const contact = await this.contactCrud.updateContact(
                req.params.id,
                req.body
            );

            res.status(200).json({
                message: "Contact updated successfully",
                contact
            });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    deleteContact = async (req, res) => {
        try {
            const result = await this.contactCrud.deleteContact(req.params.id);

            res.status(200).json(result);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };
}

module.exports = ContactController;
