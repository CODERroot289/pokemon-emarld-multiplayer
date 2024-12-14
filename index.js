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
    const position = { x: 2160, y: 4000 }

    const player = { id: socket.id, name, x: position.x, y: position.y ,motion:"northstanding",Map:"Map",pokemons:[{"pokemon":"rayquaza","level":10}]}; 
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
  socket.on('gamereq', (reqdata) => {
      function sendpokidata(pokemons){
            let pokemonData = {}

            pokemonData["playerId"] = reqdata[1]
            pokemonData["con"] = reqdata[0]
      
      
            function calculateStat(base_stat, level, isHP) {
            const iv = 31;  
            const ev = 0;   
      
            if (isHP) {
              return Math.floor(((2 * base_stat + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
            } else {
              return Math.floor(((2 * base_stat + iv + Math.floor(ev / 4)) * level) / 100) + 5;
            }
          }
      
      
            
            const pokemonName =pokemons[0].pokemon
            
            const level = pokemons[Math.floor(Math.random() * pokemons.length)].level
            if (pokemonName && level) {
              
      
              pokemonData["level"] = `${level}`
              pokemonData["attacks"] = []
              l =fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
                .then(response => {
                  if (!response.ok) {
                    throw new Error('Pokémon not found');
                  }
                  return response.json();
                })
                .then(data => {
                  pokemonData["Pokemon"] = `${data.name}`
                  if (reqdata[0]== "my"){
                  const emeraldSprite = data.sprites.back_default;
                  // console.log("my")
                  pokemonData["img"] = emeraldSprite || 'https://via.placeholder.com/100?text=No+Sprite';
                  }
                  if (reqdata[0]=="wild") {
                  // console.log("wild")
                  const emeraldSprite = data.sprites.front_default;
                  pokemonData["img"] = emeraldSprite || 'https://via.placeholder.com/100?text=No+Sprite';
                  // console.log("wild")
                  }

                  
                  
      
                  
                  const stats = data.stats;
                  stats.forEach(stat => {
                    const isHP = stat.stat.name === 'hp';
                    const calculatedStat = calculateStat(stat.base_stat, level, isHP);
                    
                    
                    
                    pokemonData[`${stat.stat.name.toUpperCase()}`] = `${calculatedStat}`
                  });
                    // console.log(pokemonData)
                    // return pokemonData
                  const moves = data.moves;
                  moves.forEach(move => {
                    const levelDetails = move.version_group_details.find(detail => detail.version_group.name === 'emerald');
      
                    if (levelDetails && levelDetails.move_learn_method.name === 'level-up') {
                      if (levelDetails.level_learned_at<= level )pokemonData["attacks"].push(move.move.name)
                      
                      
                      
                    }
                  });
                    io.emit("gameData",pokemonData )
      
                })
                // .catch(error => {
                //   console.log('Error: ' + error,pokemon);
      
                // });
                    // console.log(l)
            } else {
              console.log("undefined pokemon")
            }
      
      
          
          }

    if (reqdata[0] == "wild"){
      async function getRandomPokemon() {
            const minId = 1; // Start of National Dex
            const maxId = 1025; // End of Gen 3 Pokémon (Emerald/FireRed)

            // Generate a random ID within the range
            const randomId = Math.floor(Math.random() * (maxId - minId + 1)) + minId;

            try {
              // Fetch Pokémon data from PokéAPI
              const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
              if (!response.ok) throw new Error(`Failed to fetch Pokémon data: ${response.statusText}`);

              const data = await response.json();
              // console.log(`Random Pokémon: ${data.name.charAt(0).toUpperCase() + data.name.slice(1)}`);
              return data.name; // Returns the Pokémon name
            } catch (error) {
              console.error("sas",error);
              return null;
            }
          }

      sendopinfo = async function() {

        pokemon = await getRandomPokemon()

        pokemons = [{"pokemon":pokemon,"level":3}]
        sendpokidata(pokemons,reqdata[0])

      }    
      sendopinfo()
    }
       if (reqdata[0] == "my"){
        index = players.findIndex(player => player.id === reqdata[1])
        console.log([players[index].pokemons[0]])
        // pokemons = [{"pokemon":pokemon,"level":3}]
        sendpokidata([players[index].pokemons[0]],reqdata[0])

      }    

 

      // }












  });
});


app.get('/map', (req, res) => {
    // res.sendFile(path.join(__dirname, 'public',"Maps",'Map.png'));

    const imageName = req.query.name; // Get the 'name' query parameter

    if (!imageName) {
        res.sendFile(path.join(__dirname, 'public',"Maps",'Map.png'));
        return
    }

    // Construct the full path to the image
    const imagePath = path.join(__dirname,'public',"Maps", imageName);
    // console.log(imagePath)

    // Check if the file exists and send it
    res.sendFile(imagePath, (err) => {
        if (err) {
            res.status(404).send('Image not found');
        }
    });



});

http.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
