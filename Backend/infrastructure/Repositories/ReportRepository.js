const { Report: ReportModel } = require("../Models");
const Report = require("../../domain/Entity/Report");

class ReportRepository {
    async create(report) {
        const createdReport = await ReportModel.create({
            report_type: report.report_type,
            description: report.description,
            customer_id: report.customer_id
        });

        return new Report({
            id: createdReport.id,
            report_type: createdReport.report_type,
            description: createdReport.description,
            customer_id: createdReport.customer_id
        });
    }

    async findAll() {
        const reports = await ReportModel.findAll();

        return reports.map(report => new Report({
            id: report.id,
            report_type: report.report_type,
            description: report.description,
            customer_id: report.customer_id
        }));
    }

    async findById(id) {
        const report = await ReportModel.findByPk(id);

        if (!report) return null;

        return new Report({
            id: report.id,
            report_type: report.report_type,
            description: report.description,
            customer_id: report.customer_id
        });
    }

    async findByCustomerId(customer_id) {
        const reports = await ReportModel.findAll({
            where: { customer_id }
        });

        return reports.map(report => new Report({
            id: report.id,
            report_type: report.report_type,
            description: report.description,
            customer_id: report.customer_id
        }));
    }

    async update(id, data) {
        const report = await ReportModel.findByPk(id);

        if (!report) return null;

        await report.update(data);

        return this.findById(id);
    }

    async delete(id) {
        const report = await ReportModel.findByPk(id);

        if (!report) return false;

        await report.destroy();

        return true;
    }
}

module.exports = ReportRepository;
