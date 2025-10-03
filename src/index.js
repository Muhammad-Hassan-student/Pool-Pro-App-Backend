import express from 'express';
import cookieParser from "cookie-parser";
import cors from 'cors';
import Http from 'http';
import helmet from "helmet";    
import { Server } from "socket.io";
import connectDb from './config/db.js';
import dotenv from "dotenv";

//Recored Time of Requests
import moran from 'morgan';

//ROUTES
import authRoutes from "./routes/auth.route.js"

//Styles
import colors from 'colors';
import connectCloudinary from './config/cloudinary.config.js';

//  ====================== ================== ========================= =================

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use(moran('dev'));
dotenv.config();

// Routes
app.use("/api/auth", authRoutes)

// Socket.io setup
const server = Http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log("New client connected");
    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});
const PORT = 4000;
    connectDb();
    connectCloudinary()
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`.bgBrightGreen.brightWhite);
});