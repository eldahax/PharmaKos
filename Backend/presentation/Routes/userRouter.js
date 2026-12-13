const express = require("express");
const UserController = require("../Controllers/userController");
const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const userController = new UserController();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/refresh", userController.refresh);

router.get("/profile", auth, userController.getProfile);

router.get( "/",
    auth,
    roleMiddleware("admin"),
    userController.getAllUsers
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    userController.getUserById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    userController.updateUser
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    userController.deleteUser
);

module.exports = router;
