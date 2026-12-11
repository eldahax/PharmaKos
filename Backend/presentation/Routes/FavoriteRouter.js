const express = require("express");
const FavoriteController = require("../Controllers/FavoriteController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const favoriteController = new FavoriteController();

router.post("/", auth, favoriteController.addFavorite);

router.get("/", auth, favoriteController.getAllFavorites);
router.get("/my-favorites", auth, favoriteController.getMyFavorites);
router.get("/:user_id/:medicine_id", auth, favoriteController.getFavoriteById);

router.delete("/my-favorites/:medicine_id", auth, favoriteController.deleteMyFavorite);
router.delete("/:user_id/:medicine_id", auth, favoriteController.deleteFavorite);

module.exports = router;
