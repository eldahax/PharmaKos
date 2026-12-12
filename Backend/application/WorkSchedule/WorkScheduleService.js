const WorkSchedule = require("../../domain/Entity/WorkSchedule");
const WorkScheduleRepository = require("../../infrastructure/Repositories/WorkScheduleRepository");

class WorkScheduleService {
    constructor() {
        this.workScheduleRepository = new WorkScheduleRepository();
    }

    async createWorkSchedule(data) {
        if (
            !data.open_hour ||
            !data.closing_hour ||
            !data.day ||
            !data.branch_id
        ) {
            throw new Error("All work schedule fields are required");
        }

        if (data.open_hour >= data.closing_hour) {
            throw new Error("Opening hour must be earlier than closing hour");
        }

        const workSchedule = new WorkSchedule({
            open_hour: data.open_hour,
            closing_hour: data.closing_hour,
            day: data.day,
            branch_id: data.branch_id
        });

        const createdSchedule = await this.workScheduleRepository.create(
            workSchedule
        );

        return createdSchedule.getWorkScheduleData();
    }

    async getAllWorkSchedules() {
        const schedules = await this.workScheduleRepository.findAll();

        return schedules.map(schedule => schedule.getWorkScheduleData());
    }

    async getWorkScheduleById(id) {
        const schedule = await this.getWorkSchedule(id);

        return schedule.getWorkScheduleData();
    }

    async getWorkSchedulesByBranchId(branchId) {
        if (!branchId) {
            throw new Error("Branch ID is required");
        }

        const schedules = await this.workScheduleRepository.findByBranchId(
            branchId
        );

        return schedules.map(schedule => schedule.getWorkScheduleData());
    }

    async updateWorkSchedule(id, data) {
        const schedule = await this.getWorkSchedule(id);

        const updatedSchedule = new WorkSchedule({
            schedule_id: schedule.schedule_id,
            open_hour: data.open_hour ?? schedule.open_hour,
            closing_hour: data.closing_hour ?? schedule.closing_hour,
            day: data.day ?? schedule.day,
            branch_id: data.branch_id ?? schedule.branch_id
        });

        if (updatedSchedule.open_hour >= updatedSchedule.closing_hour) {
            throw new Error("Opening hour must be earlier than closing hour");
        }

        const result = await this.workScheduleRepository.update(id, {
            open_hour: updatedSchedule.open_hour,
            closing_hour: updatedSchedule.closing_hour,
            day: updatedSchedule.day,
            branch_id: updatedSchedule.branch_id
        });

        if (!result) {
            throw new Error("Work schedule not found");
        }

        return result.getWorkScheduleData();
    }

    async deleteWorkSchedule(id) {
        const deleted = await this.workScheduleRepository.delete(id);

        if (!deleted) {
            throw new Error("Work schedule not found");
        }

        return {
            message: "Work schedule deleted successfully"
        };
    }

    async getWorkSchedule(id) {
        const schedule = await this.workScheduleRepository.findById(id);

        if (!schedule) {
            throw new Error("Work schedule not found");
        }

        return schedule;
    }
}

module.exports = WorkScheduleService;
