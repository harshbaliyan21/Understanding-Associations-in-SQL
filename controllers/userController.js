const User = require('../models/user');

// ADD USER
exports.addUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const user = await User.create({ name, email, phone });

        res.status(201).json({
            success: true,
            user: user
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};


// GET USERS
exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        res.status(200).json({
            success: true,
            users: users
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};


// DELETE USER
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        await user.destroy();

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};