const ReportCrud = require("../../application/UserResponsibilities/ReportService");
const { Customer } = require("../../infrastructure/Models");

class ReportController {
    constructor() {
        this.reportCrud = new ReportCrud();
    }

    createReport = async (req, res) => {
        try {
            const { report_type, description, medicine_id } = req.body;

            const customer = await Customer.findOne({
                where: {
                    user_id: req.user.user_id
                }
            });

            if (!customer) {
                return res.status(404).json({
                    message: "Customer profile not found"
                });
            }

            const report = await this.reportCrud.createReport({
                report_type,
                description,
                customer_id: customer.customer_id,
                medicine_id
            });

            res.status(201).json({
                message: "Report created successfully",
                report
            });

        } catch (error) {
            console.error("CREATE REPORT ERROR:", error);

            res.status(400).json({
                message: error.message
            });
        }
    };

    getAllReports = async (req, res) => {
        try {
            const reports = await this.reportCrud.getAllReports();

            res.status(200).json(reports);
        } catch (error) {
            console.error("GET REPORTS ERROR:", error);

            res.status(500).json({
                message: error.message
            });
        }
    };

    getReportById = async (req, res) => {
        try {
            const report = await this.reportCrud.getReportById(req.params.id);

            res.status(200).json(report);
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };

    getMyReports = async (req, res) => {
        try {
            const customer = await Customer.findOne({
                where: {
                    user_id: req.user.user_id
                }
            });

            if (!customer) {
                return res.status(404).json({
                    message: "Customer profile not found"
                });
            }

            const reports = await this.reportCrud.getReportsByCustomerId(
                customer.customer_id
            );

            res.status(200).json(reports);
        } catch (error) {
            console.error("GET MY REPORTS ERROR:", error);

            res.status(500).json({
                message: error.message
            });
        }
    };

    updateReport = async (req, res) => {
        try {
            const report = await this.reportCrud.updateReport(
                req.params.id,
                req.body
            );

            res.status(200).json({
                message: "Report updated successfully",
                report
            });
        } catch (error) {
            console.error("UPDATE REPORT ERROR:", error);

            res.status(400).json({
                message: error.message
            });
        }
    };

    deleteReport = async (req, res) => {
        try {
            const result = await this.reportCrud.deleteReport(req.params.id);

            res.status(200).json(result);
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };
}

module.exports = ReportController;
