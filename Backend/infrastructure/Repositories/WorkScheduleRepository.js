const {
    WorkSchedule: WorkScheduleModel,
    Branch,
    Pharmacy
} = require("../Models");

const WorkSchedule = require("../../domain/Entity/WorkSchedule");

class WorkScheduleRepository {

    formatSchedule(schedule) {
        return new WorkSchedule({
            schedule_id: schedule.schedule_id,
            open_hour: schedule.open_hour,
            closing_hour: schedule.closing_hour,
            day: schedule.day,
            branch_id: schedule.branch_id
        });
    }

    async findPharmacyByUserId(userId) {
        return await Pharmacy.findOne({
            where: { user_id: userId }
        });
    }

    async findBranchById(branchId) {
        return await Branch.findByPk(branchId);
    }

    async create(workSchedule) {
        const branch = await Branch.findByPk(workSchedule.branch_id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        const createdSchedule = await WorkScheduleModel.create({
            open_hour: workSchedule.open_hour,
            closing_hour: workSchedule.closing_hour,
            day: workSchedule.day,
            branch_id: workSchedule.branch_id
        });

        return await this.findById(createdSchedule.schedule_id);
    }

    async findAll() {
        const schedules = await WorkScheduleModel.findAll({
            include: {
                model: Branch,
                as: "branch"
            }
        });

        return schedules.map(schedule => this.formatSchedule(schedule));
    }

    async findAllByPharmacyId(pharmacyId) {
        const schedules = await WorkScheduleModel.findAll({
            include: {
                model: Branch,
                as: "branch",
                where: {
                    pharmacy_id: pharmacyId
                },
                required: true
            }
        });

        return schedules.map(schedule => this.formatSchedule(schedule));
    }

    async findById(id) {
        const schedule = await WorkScheduleModel.findByPk(id, {
            include: {
                model: Branch,
                as: "branch"
            }
        });

        if (!schedule) return null;

        return this.formatSchedule(schedule);
    }

    async findByIdAndPharmacyId(id, pharmacyId) {
        const schedule = await WorkScheduleModel.findOne({
            where: {
                schedule_id: id
            },
            include: {
                model: Branch,
                as: "branch",
                where: {
                    pharmacy_id: pharmacyId
                },
                required: true
            }
        });

        if (!schedule) return null;

        return this.formatSchedule(schedule);
    }

    async findByBranchId(branchId) {
        const schedules = await WorkScheduleModel.findAll({
            where: {
                branch_id: branchId
            },
            include: {
                model: Branch,
                as: "branch"
            }
        });

        return schedules.map(schedule => this.formatSchedule(schedule));
    }

    async update(id, data) {
        const schedule = await WorkScheduleModel.findByPk(id);

        if (!schedule) return null;

        if (data.branch_id !== undefined) {
            const branch = await Branch.findByPk(data.branch_id);

            if (!branch) {
                throw new Error("Branch not found");
            }
        }

        await schedule.update(data);

        return await this.findById(id);
    }

    async delete(id) {
        const schedule = await WorkScheduleModel.findByPk(id);

        if (!schedule) return false;

        await schedule.destroy();

        return true;
    }
}

module.exports = WorkScheduleRepository;