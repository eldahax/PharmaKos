const UserCrud = require("../../application/User/UserService");

class UserController {
constructor() {
    this.userCrud = new UserCrud();
}

  register = async (req, res) => {
    try {
      const user = await this.userCrud.register(req.body);

      res.status(201).json({
        message: "Account created successfully",
        user
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  login = async (req, res) => {
    try {
      const { email, password } = req.body;

      const result = await this.userCrud.login(email, password);

      res.status(200).json({
        message: "Login successful",
        ...result
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  };

  getAllUsers = async (req, res) => {
    try {
      const users = await this.userCrud.getAllUsers();

      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  getUserById = async (req, res) => {
    try {
      const user = await this.userCrud.getUserById(req.params.id);

      res.status(200).json(user);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

  getProfile = async (req, res) => {
    try {
      const user = await this.userCrud.getProfile(req.user.user_id);

      res.status(200).json(user);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

  updateUser = async (req, res) => {
    try {
      const user = await this.userCrud.updateUser(
        req.params.id,
        req.body
      );

      res.status(200).json({
        message: "User updated successfully",
        user
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  deleteUser = async (req, res) => {
    try {
      const result = await this.userCrud.deleteUser(req.params.id);

      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        const result = await this.userCrud.refresh(refreshToken);

        res.status(200).json(result);
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};
}

module.exports = UserController;