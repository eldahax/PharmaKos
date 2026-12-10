
class WorkSchedule {
    constructor({
        schedule_id,
        open_hour,
        closing_hour,
        day,
        branch_id
    }) {
        this.schedule_id = schedule_id;
        this.open_hour = open_hour;
        this.closing_hour = closing_hour;
        this.day = day;
        this.branch_id = branch_id;
    }

    getWorkScheduleData() {
        return {
            schedule_id: this.schedule_id,
            open_hour: this.open_hour,
            closing_hour: this.closing_hour,
            day: this.day,
            branch_id: this.branch_id
        };
    }
}

module.exports = WorkSchedule;
