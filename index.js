const express = require('express');
const path = require('path');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Array to store players
const players = [];

// Function to generate random coordinates
function generateRandomCoordinates() {
  return {
    x: Math.floor(Math.random() * (320 - 16)), // Ensure player fits within 320 width
    y: Math.floor(Math.random() * (480 - 20))  // Ensure player fits within 480 height
  };
}

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log('A user connected');

  // Listen for name submission from the client
  socket.on('message', (message) => {
    // console.log('Received message:', message);
    for (x of players){
      if ((x.name == message.name)&&(x.id == message.id)){
        // console.log("bhabahaha")
        // console.log()
        players[players.indexOf(x)] = message
      }
    }

    io.emit('gameState', { players });
  });
  socket.on('players_data', (player) => {
    // console.log(player)
    for (x of players){
      if (x.id == player.id)players[players.indexOf(x)] = player

    }
    io.emit('playerupdate', { player });
  })
  socket.on('chatmsg', (chatmsg) => {
    io.emit('getmsg', chatmsg);

  })
  socket.on('setName', (name) => {
    const position = { x: 304, y: 320 }//generateRandomCoordinates();

    const player = { id: socket.id, name, x: position.x, y: position.y ,motion:"northstanding"}; // Create a new player with random position
    players.push(player);
    console.log(`Player joined: ${name} at (${position.x}, ${position.y})`);

    // Send the player's coordinates in JSON format
    const playerCoordinates = JSON.stringify({ playerId: socket.id, name, x: position.x, y: position.y });
    console.log(`Sending player coordinates: ${playerCoordinates}`);

    // Send updated game state to all clients
    io.emit('gameState', { players });

    // Print coordinates in JSON format
    console.log(`Current players: ${JSON.stringify(players)}`);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
    // Remove player from the list
    const index = players.findIndex(player => player.id === socket.id);
    if (index !== -1) players.splice(index, 1);
    
    // Send updated game state to all clients
    io.emit('gameState', { players });
    io.emit('disconnected', socket.id );

    // Print updated player coordinates in JSON format
    console.log(`Updated players after disconnect: ${JSON.stringify(players)}`);
  });
});

// Serve the map file
app.get('/map', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', '0-1-SLATEPORT CITY.png'));
});

http.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
