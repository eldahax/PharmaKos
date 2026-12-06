const express = require("express");
const UserController = require("../Controllers/userController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const userController = new UserController();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/refresh", userController.refresh);

router.get("/profile", auth, userController.getProfile);
router.get("/", auth, userController.getAllUsers);
router.get("/:id", auth, userController.getUserById);

router.put("/:id", auth, userController.updateUser);
router.delete("/:id", auth, userController.deleteUser);

module.exports = router;