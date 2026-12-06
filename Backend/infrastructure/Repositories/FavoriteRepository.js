const { Favorite: FavoriteModel } = require("../Models");
const Favorite = require("../../domain/Entity/Favorite");

class FavoriteRepository {
    async create(favorite) {
        const createdFavorite = await FavoriteModel.create({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id
        });

        return new Favorite({
            user_id: createdFavorite.user_id,
            medicine_id: createdFavorite.medicine_id
        });
    }

    async findAll() {
        const favorites = await FavoriteModel.findAll();

        return favorites.map(favorite => new Favorite({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id
        }));
    }

    async findById(user_id, medicine_id) {
        const favorite = await FavoriteModel.findOne({
            where: {
                user_id,
                medicine_id
            }
        });

        if (!favorite) return null;

        return new Favorite({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id
        });
    }

    async delete(user_id, medicine_id) {
        const favorite = await FavoriteModel.findOne({
            where: {
                user_id,
                medicine_id
            }
        });

        if (!favorite) return false;

        await favorite.destroy();

        return true;
    }
}

module.exports = FavoriteRepository;
