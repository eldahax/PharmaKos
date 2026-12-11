const { Report: ReportModel } = require("../Models");

class ReportRepository {

    async create(report) {
        const createdReport = await ReportModel.create({
            report_type: report.report_type,
            description: report.description,
            customer_id: report.customer_id,
            medicine_id: report.medicine_id
        });

        return await this.findById(createdReport.id);
    }

    async findAll() {
        const reports = await ReportModel.findAll({
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        return reports.map(report => report.toJSON());
    }

    async findById(id) {
        const report = await ReportModel.findByPk(id, {
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        if (!report) {
            return null;
        }

        return report.toJSON();
    }

    async findByCustomerId(customer_id) {
        const reports = await ReportModel.findAll({
            where: { customer_id },
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        return reports.map(report => report.toJSON());
    }

    async update(id, data) {
        const report = await ReportModel.findByPk(id);

        if (!report) {
            return null;
        }

        await report.update({
            report_type: data.report_type,
            description: data.description,
            customer_id: data.customer_id,
            medicine_id: data.medicine_id
        });

        return await this.findById(id);
    }

    async delete(id) {
        const report = await ReportModel.findByPk(id);

        if (!report) {
            return false;
        }

        await report.destroy();

        return true;
    }
}

module.exports = ReportRepository;
