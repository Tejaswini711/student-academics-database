const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
    console.error("MONGO_URI not found. Check your .env file.");
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });

app.get('/', (req, res) => {
    res.send("Student Management Server is Running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});