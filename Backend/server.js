import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { YSocketIO } from "y-socket.io/dist/server";

const app = express();
app.use(express.static("public"));

const httpServer = createServer(app);

const PORT = process.env.PORT || 3000;

const io = new Server(httpServer, {
    cors: {
        origin: process.env.CLIENT_URL,
        methods: ["GET", "POST"],
    },
});

const ySocketIO = new YSocketIO(io);
ySocketIO.initialize();

app.get("/", (req, res) => {
    res.send("asim rocks again");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok",
    });
});

httpServer.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});