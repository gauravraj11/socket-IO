const express = require("express");
const app = express();
const http = require("http").createServer(app);

const io = require("socket.io")(http);

// serve static files (client)
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // Receive message from client
  socket.on("chatMessage", (msg) => {
    console.log("Message:", msg);

    // Send message to ALL clients
    io.emit("chatMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

http.listen(9000, () => {
  console.log("Server running on http://localhost:9000");
});
