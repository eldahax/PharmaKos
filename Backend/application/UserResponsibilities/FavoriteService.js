const Favorite = require("../../domain/Entity/Favorite");
const FavoriteRepository = require("../../infrastructure/Repositories/FavoriteRepository");

class FavoriteService {
    constructor() {
        this.favoriteRepository = new FavoriteRepository();
    }

    async addFavorite(user_id, medicine_id) {
        if (!user_id || !medicine_id) {
            throw new Error("User ID and Medicine ID are required");
        }

        const existingFavorite = await this.favoriteRepository.findById(
            user_id,
            medicine_id
        );

        if (existingFavorite) {
            throw new Error("Medicine is already in favorites");
        }

        const favorite = new Favorite({
            user_id,
            medicine_id
        });

        return await this.favoriteRepository.create(favorite);
    }

    async getAllFavorites() {
        const favorites = await this.favoriteRepository.findAll();

        return favorites.map(favorite => ({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id,
            user: favorite.user,
            medicine: favorite.medicine
        }));
    }
    async getFavoritesByUserId(user_id) {
        if (!user_id) {
            throw new Error("User ID is required");
        }

        const favorites = await this.favoriteRepository.findByUserId(user_id);

        return favorites.map(favorite => ({
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id,

            user: favorite.user ? {
                user_id: favorite.user.user_id,
                first_name: favorite.user.first_name,
                last_name: favorite.user.last_name
            } : null,

            medicine: favorite.medicine ? {
                medicine_id: favorite.medicine.medicine_id,
                name: favorite.medicine.name
            } : null
        }));
    }
    async getFavorite(user_id, medicine_id) {
        const favorite = await this.favoriteRepository.findById(
            user_id,
            medicine_id
        );

        if (!favorite) {
            throw new Error("Favorite not found");
        }

        return favorite;
    }

    async getFavoriteById(user_id, medicine_id) {
        const favorite = await this.getFavorite(user_id, medicine_id);

        return {
            user_id: favorite.user_id,
            medicine_id: favorite.medicine_id,
            user: favorite.user,
            medicine: favorite.medicine
        };
    }

    async deleteFavorite(user_id, medicine_id) {
        const deleted = await this.favoriteRepository.delete(
            user_id,
            medicine_id
        );

        if (!deleted) {
            throw new Error("Favorite not found");
        }

        return {
            message: "Favorite deleted successfully"
        };
    }
}

module.exports = FavoriteService;