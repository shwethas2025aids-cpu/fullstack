
const express = require('express');
require('dotenv').config();
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// Authentication routes
app.use('/api/auth', require('./routes/authRoutes'));

// Task routes
app.use('/tasks', require('./routes/taskRoutes'));

// Upload routes
app.use('/ai', require('./routes/uploadRoutes'));

app.get('/', (req, res) => {
    res.send("My backend server is working!");
});

app.use('/ai', require('./routes/aiRoutes'));

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

// Error middleware
app.use(errorHandler);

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
