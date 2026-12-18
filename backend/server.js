const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const customerRoutes = require("./routes/customerRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// CORS
app.use(cors({
    origin: "http://127.0.0.1:5501"
}));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Customer Routes
app.use("/api/customers", customerRoutes);

// Home Route
app.use(express.static("../frontend"));

app.get("/", (req, res) => {
    res.redirect("/account.html");
});

// MongoDB Connection
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
        console.log("Database Name:", mongoose.connection.name);

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
