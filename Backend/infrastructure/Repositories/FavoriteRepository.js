const {
    Favorite: FavoriteModel,
    User,
    Medicine
} = require("../Models");

class FavoriteRepository {

    async create(favorite) {
        await FavoriteModel.create({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id
        });

        return await this.findById(
            favorite.user_id,
            favorite.medicine_id
        );
    }

    async findAll() {
        return await FavoriteModel.findAll({
            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["user_id", "first_name", "last_name"]
                },
                {
                    model: Medicine,
                    as: "medicine",
                    attributes: ["medicine_id", "name"]
                }
            ]
        });
    }

    async findByUserId(user_id) {
        return await FavoriteModel.findAll({
            where: {
                user_id: user_id
            },
            include: [
                {
                    association: "user",
                    attributes: [
                        "user_id",
                        "first_name",
                        "last_name"
                    ],
                    required: false
                },
                {
                    association: "medicine",
                    attributes: [
                        "medicine_id",
                        "name"
                    ],
                    required: false
                }
            ]
        });
    }

    async findById(user_id, medicine_id) {
        return await FavoriteModel.findOne({
            where: {
                user_id,
                medicine_id
            },
            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["user_id", "first_name", "last_name"]
                },
                {
                    model: Medicine,
                    as: "medicine",
                    attributes: ["medicine_id", "name"]
                }
            ]
        });
    }

    async delete(user_id, medicine_id) {
        const favorite = await FavoriteModel.findOne({
            where: {
                user_id,
                medicine_id
            }
        });

        if (!favorite) {
            return false;
        }

        await favorite.destroy();

        return true;
    }
}

module.exports = FavoriteRepository;