const AuthService = require("../../infrastructure/Services/AuthService");

const authService = new AuthService();

const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Access token is required"
            });
        }

        req.user = authService.verifyToken(token);

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = auth;