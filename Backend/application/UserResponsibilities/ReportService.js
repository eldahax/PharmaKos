const Report = require("../../domain/Entity/Report");
const ReportRepository = require("../../infrastructure/Repositories/ReportRepository");

class ReportService {
    constructor() {
        this.reportRepository = new ReportRepository();
    }

    async createReport({ report_type, description, customer_id }) {
        if (!report_type || !description || !customer_id) {
            throw new Error("All report fields are required");
        }

        const report = new Report({
            report_type,
            description,
            customer_id
        });

        const createdReport = await this.reportRepository.create(report);

        return createdReport.getReportData();
    }

    async getAllReports() {
        const reports = await this.reportRepository.findAll();

        return reports.map(report => report.getReportData());
    }

    async getReportById(id) {
        const report = await this.getReport(id);

        return report.getReportData();
    }

    async getReportsByCustomerId(customer_id) {
        if (!customer_id) {
            throw new Error("Customer ID is required");
        }

        const reports = await this.reportRepository.findByCustomerId(customer_id);

        return reports.map(report => report.getReportData());
    }

    async updateReport(id, data) {
        const report = await this.getReport(id);

        const updatedReport = new Report({
            ...report,
            report_type: data.report_type ?? report.report_type,
            description: data.description ?? report.description,
            customer_id: report.customer_id
        });

        const result = await this.reportRepository.update(id, {
            report_type: updatedReport.report_type,
            description: updatedReport.description
        });

        if (!result) {
            throw new Error("Report not found");
        }

        return result.getReportData();
    }

    async deleteReport(id) {
        const deleted = await this.reportRepository.delete(id);

        if (!deleted) {
            throw new Error("Report not found");
        }

        return { message: "Report deleted successfully" };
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
