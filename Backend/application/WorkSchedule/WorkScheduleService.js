const WorkSchedule = require("../../domain/Entity/WorkSchedule");
const WorkScheduleRepository = require("../../infrastructure/Repositories/WorkScheduleRepository");

class WorkScheduleService {
    constructor() {
        this.workScheduleRepository = new WorkScheduleRepository();
    }

    isAdmin(user) {
        return user.roles?.includes("admin");
    }

    isPharmacy(user) {
        return user.roles?.includes("pharmacy");
    }

    async getPharmacy(user) {
        if (!this.isPharmacy(user)) {
            throw new Error("Access denied");
        }

        const pharmacy = await this.workScheduleRepository.findPharmacyByUserId(
            user.user_id
        );

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return pharmacy;
    }

    async checkBranchOwnership(branchId, user) {
        const branch = await this.workScheduleRepository.findBranchById(branchId);

        if (!branch) {
            throw new Error("Branch not found");
        }

        if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            if (String(branch.pharmacy_id) !== String(pharmacy.license_id)) {
                throw new Error("You cannot access another pharmacy's branch");
            }
        } else if (!this.isAdmin(user)) {
            throw new Error("Access denied");
        }

        return branch;
    }

    async getAuthorizedSchedule(id, user) {
        if (this.isAdmin(user)) {
            const schedule = await this.workScheduleRepository.findById(id);

            if (!schedule) {
                throw new Error("Work schedule not found");
            }

            return schedule;
        }

        if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            const schedule = await this.workScheduleRepository.findByIdAndPharmacyId(
                id,
                pharmacy.license_id
            );

            if (!schedule) {
                throw new Error("Work schedule not found");
            }

            return schedule;
        }

        throw new Error("Access denied");
    }

    async createWorkSchedule(data, user) {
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

        await this.checkBranchOwnership(data.branch_id, user);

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

    async getAllWorkSchedules(user) {
        let schedules;

        if (this.isAdmin(user)) {
            schedules = await this.workScheduleRepository.findAll();
        } else if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            schedules = await this.workScheduleRepository.findAllByPharmacyId(
                pharmacy.license_id
            );
        } else {
            throw new Error("Access denied");
        }

        return schedules.map(schedule => schedule.getWorkScheduleData());
    }

    async getWorkScheduleById(id, user) {
        const schedule = await this.getAuthorizedSchedule(id, user);
        return schedule.getWorkScheduleData();
    }

    async getWorkSchedulesByBranchId(branchId, user) {
        if (!branchId) {
            throw new Error("Branch ID is required");
        }

        await this.checkBranchOwnership(branchId, user);

        const schedules = await this.workScheduleRepository.findByBranchId(
            branchId
        );

        return schedules.map(schedule => schedule.getWorkScheduleData());
    }

    async updateWorkSchedule(id, data, user) {
        const schedule = await this.getAuthorizedSchedule(id, user);

        const branchId = data.branch_id ?? schedule.branch_id;

        await this.checkBranchOwnership(branchId, user);

        const updatedSchedule = new WorkSchedule({
            schedule_id: schedule.schedule_id,
            open_hour: data.open_hour ?? schedule.open_hour,
            closing_hour: data.closing_hour ?? schedule.closing_hour,
            day: data.day ?? schedule.day,
            branch_id: branchId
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

    async deleteWorkSchedule(id, user) {
        await this.getAuthorizedSchedule(id, user);

        const deleted = await this.workScheduleRepository.delete(id);

        if (!deleted) {
            throw new Error("Work schedule not found");
        }

        return {
            message: "Work schedule deleted successfully"
        };
    }
}

module.exports = WorkScheduleService;
