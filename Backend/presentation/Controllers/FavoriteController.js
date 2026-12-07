const FavoriteCrud = require("../../application/UserResponsibilities/FavoriteService");

class FavoriteController {
    constructor() {
        this.favoriteCrud = new FavoriteCrud();
    }

    addFavorite = async (req, res) => {
        try {
            const { medicine_id } = req.body;
            const user_id = req.user.user_id;

            const favorite = await this.favoriteCrud.addFavorite(
                user_id,
                medicine_id
            );

            res.status(201).json({
                message: "Favorite added successfully",
                favorite
            });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    getAllFavorites = async (req, res) => {
        try {
            const favorites = await this.favoriteCrud.getAllFavorites();

            res.status(200).json(favorites);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    getFavoriteById = async (req, res) => {
        try {
            const { user_id, medicine_id } = req.params;

            const favorite = await this.favoriteCrud.getFavoriteById(
                user_id,
                medicine_id
            );

            res.status(200).json(favorite);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };

    getMyFavorites = async (req, res) => {
        try {
            const user_id = req.user.user_id;

            const favorites = await this.favoriteCrud.getAllFavorites();

            const userFavorites = favorites.filter(
                favorite => favorite.user_id === user_id
            );

            res.status(200).json(userFavorites);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    deleteFavorite = async (req, res) => {
        try {
            const { user_id, medicine_id } = req.params;

            const result = await this.favoriteCrud.deleteFavorite(
                user_id,
                medicine_id
            );

            res.status(200).json(result);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };

    deleteMyFavorite = async (req, res) => {
        try {
            const user_id = req.user.user_id;
            const { medicine_id } = req.params;

            const result = await this.favoriteCrud.deleteFavorite(
                user_id,
                medicine_id
            );

            res.status(200).json(result);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };
}

module.exports = FavoriteController;
