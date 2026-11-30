const express = require('express');
require('dotenv').config();
const helmet = require('helmet');
const connectDB = require('./config/db');

const app = express();
app.use(helmet());
app.use(express.json());

// Task routes
app.use('/tasks', require('./routes/taskRoutes'));

app.get('/', (req, res) => {
    res.send("My backend server is working!");
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();