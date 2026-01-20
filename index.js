const express = require("express");
const app = express();
const path = require("path");
const { createServer } = require("http");
const { Server } = require("socket.io");
const server = createServer(app);
const io = new Server(server);
const connect = require("./config/db-connection");
const ejs = require("ejs");

app.set("view engine", "ejs");
// app.set()
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile("index.html");
});

app.get("/chat/:name/:roomId", async (req, res) => {
  res.render("index", {
    roomId: req.params.roomId,
    username: req.params.name,
  });
});

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  socket.on("disconnect", () => {
    console.log("user disconnected successfully", socket.id);
  });

  socket.on("join_room", (data) => {
    console.log("joining a room", data.roomId);
    socket.join(data.roomId);
  });

  socket.on("new_msg", (data) => {
    console.log(data);

    io.to(data.roomId).emit("msg-rcvd", data);
  });
});

server.listen(3000, async () => {
  console.log("listing with localhost:3000");
  await connect().then(() => {
    console.log("Db connected sussfully");
  });
});
