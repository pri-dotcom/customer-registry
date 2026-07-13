const jwt = require("jsonwebtoken");

const Customer = require("../models/Customer");
const Agent = require("../models/Agent");
const Admin = require("../models/Admin");

const authMiddleware = async (req, res, next) => {
    try {

        let token;

        // Get Token from Header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        // No Token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        // Verify Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        let user = null;

        // Find User Based on Role
        if (decoded.role === "customer") {
            user = await Customer.findById(decoded.id).select("-password");
        }

        else if (decoded.role === "agent") {
            user = await Agent.findById(decoded.id).select("-password");
        }

        else if (decoded.role === "admin") {
            user = await Admin.findById(decoded.id).select("-password");
        }

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. User not found."
            });
        }

        // Attach User
        req.user = user;

        next();

    } catch (error) {

        console.error(error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });

    }
};

module.exports = authMiddleware;