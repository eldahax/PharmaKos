const Report = require("../../domain/Entity/Report");
const ReportRepository = require("../../infrastructure/Repositories/ReportRepository");

class ReportService {
    constructor() {
        this.reportRepository = new ReportRepository();
    }

    async createReport({ report_type, description, customer_id, medicine_id }) {
        if (
            !report_type?.trim() ||
            !description?.trim() ||
            !customer_id ||
            !medicine_id
        ) {
            throw new Error("All report fields are required");
        }

        const report = new Report({
            report_type: report_type.trim(),
            description: description.trim(),
            customer_id: Number(customer_id),
            medicine_id: Number(medicine_id)
        });

        return await this.reportRepository.create(report);
    }

    async getAllReports() {
        return await this.reportRepository.findAll();
    }

    async getReportById(id) {
        return await this.getReport(id);
    }

    async getReportsByCustomerId(customer_id) {
        if (!customer_id) {
            throw new Error("Customer ID is required");
        }

        return await this.reportRepository.findByCustomerId(customer_id);
    }

    async updateReport(id, data) {
        const report = await this.getReport(id);

        const updatedReport = await this.reportRepository.update(id, {
            report_type: data.report_type?.trim() || report.report_type,
            description: data.description?.trim() || report.description,
            medicine_id: data.medicine_id
                ? Number(data.medicine_id)
                : report.medicine_id,
            customer_id: report.customer_id
        });

        if (!updatedReport) {
            throw new Error("Report not found");
        }

        return updatedReport;
    }

    async deleteReport(id) {
        const deleted = await this.reportRepository.delete(id);

        if (!deleted) {
            throw new Error("Report not found");
        }

        return {
            message: "Report deleted successfully"
        };
    }

    async getReport(id) {
        const report = await this.reportRepository.findById(id);

        if (!report) {
            throw new Error("Report not found");
        }

        return report;
    }
}

module.exports = ReportService;
