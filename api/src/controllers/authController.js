const authService = require('../services/authService');

const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        const { success, token, message } = await authService.login(username, password);

        if (success) {
            return res.status(200).json({ success: true, token });
        }

        return res.status(401).json({ success: false, message });
    } catch (error) {
        next(error);
    }
};

module.exports = { login };