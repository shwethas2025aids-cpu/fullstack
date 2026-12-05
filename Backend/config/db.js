const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log('DB connected successfully');
        console.log('Connected Database:', mongoose.connection.name);

    } catch (error) {
        console.log('Database connection failed!');
        console.log('Error:', error.message);
        throw error;
    }
};

module.exports = connectDB;

