const http = require("http").createServer();
const io = require("socket.io")(http, {
  cors: { origin: "*" }
});

let players = {};

io.on("connection", socket => {
  console.log("Player connected:", socket.id);

  players[socket.id] = {
    x: 0,
    y: 0,
    role: "survivor"
  };

  socket.on("input", data => {
    players[socket.id].x += data.x;
    players[socket.id].y += data.y;
  });

  socket.on("disconnect", () => {
    delete players[socket.id];
  });
});

setInterval(() => {
  io.emit("state", players);
}, 50);

http.listen(10000, () => console.log("Server running"));
