const Customer = require("../models/Customer");
const Agent = require("../models/Agent");
const Admin = require("../models/Admin");

const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// Register User
const register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // Check required fields
        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Check if email already exists
        const existingCustomer = await Customer.findOne({ email });
        const existingAdmin = await Admin.findOne({ email });
        const existingAgent = await Agent.findOne({ email });

        if (existingCustomer || existingAdmin || existingAgent) {
            return res.status(409).json({
                success: false,
                message: "Email already exists."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const customer = await Customer.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: "customer"
        });

       return res.status(201).json({
    success: true,
    message: "Registration successful.",
    token: generateToken(customer._id, customer.role),
    user: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        role: customer.role
    }
});

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
// Login User
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        // Find user
      let user = await Admin.findOne({ email });

if (!user) {
    user = await Customer.findOne({ email });
}

if (!user) {
    return res.status(401).json({
        success: false,
        message: "Invalid email or password."
    });
}

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }
       
        const token = generateToken(user._id, user.role);
       
       return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
    success: false,
    message: "Internal Server Error"
});
    }
};
    const agentLogin = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const agent = await Agent.findOne({ email });

        if (!agent) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const isMatch = await bcrypt.compare(password, agent.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Agent login successful.",
            token: generateToken(agent._id, agent.role),
            user: {
                id: agent._id,
                name: agent.name,
                email: agent.email,
                role: agent.role
            }
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};
module.exports = {
    register,
    login,
    agentLogin
};