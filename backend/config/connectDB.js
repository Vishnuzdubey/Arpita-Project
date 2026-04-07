const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ MongoDB connection successful");
    } catch (err) {
        console.error("❌ MongoDB connection failed:", err);
    }
};

module.exports = connectDB;
