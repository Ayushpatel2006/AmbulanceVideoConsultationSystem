const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const videoRoutes = require("./routes/videoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/video", videoRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // 🔥 ROLE JOIN
  socket.on("join_role", (role) => {
    socket.join(role);
    console.log(`👤 Joined as ${role}`);
  });

  // 🚑 CALL REQUEST
  socket.on("call_request", (data) => {
    console.log("📞 CALL RECEIVED:", data);

    data.socketId = socket.id;

    // 🔥 ONLY DOCTOR
    io.to("doctor").emit("incoming_call", data);
  });

  // 👨‍⚕️ ACCEPT
  socket.on("call_accepted", (data) => {
    console.log("✅ CALL ACCEPTED:", data);

    io.to(data.socketId).emit("call_accepted", data);
  });

  // ❌ REJECT
  socket.on("call_rejected", (data) => {
    console.log("❌ CALL REJECTED:", data);

    io.to(data.socketId).emit("call_rejected");
  });

  // 📍 LOCATION
  socket.on("send_location", (data) => {
    io.emit("receive_location", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Disconnected:", socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});