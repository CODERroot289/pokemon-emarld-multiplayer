const express = require('express');
const path = require('path');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const fs = require('fs');
const PORT = process.env.PORT || 3000;


app.use(express.static(path.join(__dirname, 'public')));


const players = [];
app.get('/random-music', (req, res) => {
    const musicDir = path.join(__dirname, 'public','sounds','music');
    fs.readdir(musicDir, (err, files) => {
        if (err) {
            return res.status(500).send('Error reading music directory');
        }
        const mp3Files = files.filter(file => file.endsWith('.mp3'));
        if (mp3Files.length === 0) {
            return res.status(404).send('No MP3 files found');
        }
        const randomFile = mp3Files[Math.floor(Math.random() * mp3Files.length)];
        res.json({ file: `/sounds/music/${randomFile}` });
    });
});


function generateRandomCoordinates() {
  return {
    x: Math.floor(Math.random() * (320 - 16)), 
    y: Math.floor(Math.random() * (480 - 20))  
  };
}


io.on('connection', (socket) => {
  console.log('A user connected');

  
  socket.on('message', (message) => {
    
    for (x of players){
      if ((x.name == message.name)&&(x.id == message.id)){
        
        
        players[players.indexOf(x)] = message
      }
    }

    io.emit('gameState', { players });
  });
  socket.on('players_data', (player) => {
    
    for (x of players){
      if (x.id == player.id)players[players.indexOf(x)] = player

    }
    io.emit('playerupdate', { player });
  })
  socket.on('chatmsg', (chatmsg) => {
    io.emit('getmsg', chatmsg);

  })
  socket.on('setName', (name) => {
    const position = { x: 304, y: 320 }

    const player = { id: socket.id, name, x: position.x, y: position.y ,motion:"northstanding"}; 
    players.push(player);
    console.log(`Player joined: ${name} at (${position.x}, ${position.y})`);

    
    const playerCoordinates = JSON.stringify({ playerId: socket.id, name, x: position.x, y: position.y });
    console.log(`Sending player coordinates: ${playerCoordinates}`);

    
    io.emit('gameState', { players });

    
    console.log(`Current players: ${JSON.stringify(players)}`);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
    
    const index = players.findIndex(player => player.id === socket.id);
    if (index !== -1) players.splice(index, 1);
    
    
    io.emit('gameState', { players });
    io.emit('disconnected', socket.id );

    
    console.log(`Updated players after disconnect: ${JSON.stringify(players)}`);
  });
});


app.get('/map', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', '0-1-SLATEPORT CITY.png'));
});

http.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
