import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "public", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static(uploadsDir));

  // In-memory state
  const messages: any[] = [];
  const users = new Map(); // socketId -> userData
  const onlineUsers = new Set();

  // API Routes
  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl, type: req.file.mimetype });
  });

  app.get("/api/messages", (req, res) => {
    res.json(messages);
  });

  // Socket.io Logic
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join", (userData) => {
      users.set(socket.id, userData);
      onlineUsers.add(userData.id);
      io.emit("userStatus", { userId: userData.id, status: "online" });
      io.emit("onlineUsers", Array.from(onlineUsers));
    });

    socket.on("sendMessage", (message) => {
      const newMessage = {
        ...message,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        status: "sent",
      };
      messages.push(newMessage);
      io.emit("message", newMessage);
      
      // Simulate delivery and read status
      setTimeout(() => {
        newMessage.status = "delivered";
        io.emit("messageStatus", { id: newMessage.id, status: "delivered" });
      }, 1000);

      setTimeout(() => {
        newMessage.status = "read";
        io.emit("messageStatus", { id: newMessage.id, status: "read" });
      }, 3000);
    });

    socket.on("typing", (data) => {
      socket.broadcast.emit("userTyping", data);
    });

    socket.on("disconnect", () => {
      const userData = users.get(socket.id);
      if (userData) {
        onlineUsers.delete(userData.id);
        io.emit("userStatus", { userId: userData.id, status: "offline" });
        io.emit("onlineUsers", Array.from(onlineUsers));
        users.delete(socket.id);
      }
      console.log("User disconnected:", socket.id);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
