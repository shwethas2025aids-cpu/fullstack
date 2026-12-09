
import { io } from "socket.io-client";

const socket = io("https://fullstack-4vtb.onrender.com", {
    autoConnect: true,
    withCredentials: true
});

export default socket;
