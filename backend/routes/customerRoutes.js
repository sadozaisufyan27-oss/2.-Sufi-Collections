
const express = require("express");
const Customer = require("../models/customer");

const router = express.Router();

// Create Customer
router.post("/account", async (req, res) => {
    try {
        const {
            fullName,
            email,
            mobile,
            city,
            address
        } = req.body;

        // Check All Fields
        if (!fullName || !email || !mobile || !city || !address) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });
        }

        // Check Existing Email
        const existingCustomer = await Customer.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered."
            });
        }

        // Save Customer
        const customer = await Customer.create({
            fullName,
            email: email.trim().toLowerCase(),
            mobile,
            city,
            address
        });

        res.status(201).json({
            success: true,
            message: "Customer registered successfully!",
            customer
        });

    } catch (error) {
        console.error("Customer Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Customer registration failed."
        });
    }
});

module.exports = router;
