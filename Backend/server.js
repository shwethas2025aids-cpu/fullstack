
const express = require('express');
require('dotenv').config();
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const cookieParser = require('cookie-parser');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
    'http://localhost:5173',
    'https://fullstack-fawn-mu.vercel.app'
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});

io.on("connection", (socket) => {
    console.log("user connected");
    console.log("socket.id", socket.id);

    socket.on("send_message", (message) => {
        console.log("Message received:", message);
        io.emit("receive_message", message);
    });

    socket.emit('welcome', "greeting from server to client");

    socket.on("receive_message", (message) => {
        io.emit("receive_message", message);
    });
});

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

// Chat socket
require('./sockets/chatSocket')(io);

// Error middleware
app.use(errorHandler);

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 3000;

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
