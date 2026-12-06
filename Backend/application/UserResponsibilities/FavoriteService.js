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

        const createdFavorite = await this.favoriteRepository.create(favorite);

        return createdFavorite.getFavoriteData();
    }

    async getAllFavorites() {
        const favorites = await this.favoriteRepository.findAll();

        return favorites.map(favorite => favorite.getFavoriteData());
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

        return favorite.getFavoriteData();
    }

    async deleteFavorite(user_id, medicine_id) {
        const deleted = await this.favoriteRepository.delete(
            user_id,
            medicine_id
        );

        if (!deleted) {
            throw new Error("Favorite not found");
        }

        return { message: "Favorite deleted successfully" };
    }
}

module.exports = FavoriteService;
