const {
    Favorite: FavoriteModel,
    User,
    Medicine
} = require("../Models");

class FavoriteRepository {

    async create(favorite) {
        const createdFavorite = await FavoriteModel.create({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id
        });

        return createdFavorite;
    }

    async findAll() {
        const favorites = await FavoriteModel.findAll({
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

        return favorites;
    }

    async findById(user_id, medicine_id) {
        const favorite = await FavoriteModel.findOne({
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

        return favorite;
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
