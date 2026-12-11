class Report {
    constructor({
        id,
        report_type,
        description,
        customer_id,
        medicine_id
    }) {
        this.id = id;
        this.report_type = report_type;
        this.description = description;
        this.customer_id = customer_id;
        this.medicine_id = medicine_id;
    }

    getReportData() {
        return {
            id: this.id,
            report_type: this.report_type,
            description: this.description,
            customer_id: this.customer_id,
            medicine_id: this.medicine_id
        };
    }
}

module.exports = Report;
