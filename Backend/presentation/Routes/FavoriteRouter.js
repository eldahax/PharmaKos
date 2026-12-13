
const express = require("express");
const FavoriteController = require("../Controllers/FavoriteController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const favoriteController = new FavoriteController();

router.post(
    "/",
    auth,
    roleMiddleware("customer"),
    favoriteController.addFavorite
);

router.get(
    "/",
    auth,
    roleMiddleware("admin"),
    favoriteController.getAllFavorites
);

router.get(
    "/my-favorites",
    auth,
    roleMiddleware("customer"),
    favoriteController.getMyFavorites
);

router.get(
    "/:user_id/:medicine_id",
    auth,
    roleMiddleware("admin"),
    favoriteController.getFavoriteById
);

router.delete(
    "/my-favorites/:medicine_id",
    auth,
    roleMiddleware("customer"),
    favoriteController.deleteMyFavorite
);

router.delete(
    "/:user_id/:medicine_id",
    auth,
    roleMiddleware("admin"),
    favoriteController.deleteFavorite
);

module.exports = router;
