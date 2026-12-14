const WorkScheduleCrud = require("../../application/WorkSchedule/WorkScheduleService");

class WorkScheduleController {
    constructor() {
        this.workScheduleCrud = new WorkScheduleCrud();
    }

    createWorkSchedule = async (req, res) => {
        try {
            const schedule = await this.workScheduleCrud.createWorkSchedule(
                req.body,
                req.user
            );

            res.status(201).json({
                message: "Work schedule created successfully",
                schedule
            });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    getAllWorkSchedules = async (req, res) => {
        try {
            const schedules = await this.workScheduleCrud.getAllWorkSchedules(
                req.user
            );

            res.status(200).json(schedules);
        } catch (error) {
            res.status(403).json({ message: error.message });
        }
    };

    getWorkScheduleById = async (req, res) => {
        try {
            const schedule = await this.workScheduleCrud.getWorkScheduleById(
                req.params.id,
                req.user
            );

            res.status(200).json(schedule);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };

    getWorkSchedulesByBranchId = async (req, res) => {
        try {
            const schedules = await this.workScheduleCrud.getWorkSchedulesByBranchId(
                req.params.branch_id,
                req.user
            );

            res.status(200).json(schedules);
        } catch (error) {
            res.status(403).json({ message: error.message });
        }
    };

    updateWorkSchedule = async (req, res) => {
        try {
            const schedule = await this.workScheduleCrud.updateWorkSchedule(
                req.params.id,
                req.body,
                req.user
            );

            res.status(200).json({
                message: "Work schedule updated successfully",
                schedule
            });
        } catch (error) {
            res.status(403).json({ message: error.message });
        }
    };

    deleteWorkSchedule = async (req, res) => {
        try {
            const result = await this.workScheduleCrud.deleteWorkSchedule(
                req.params.id,
                req.user
            );

            res.status(200).json(result);
        } catch (error) {
            res.status(403).json({ message: error.message });
        }
    };
}

module.exports = WorkScheduleController;