const express = require('express');
const path = require('path');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const fs = require('fs');
const PORT = process.env.PORT || 3000;



app.use(express.static(path.join(__dirname, 'public')));
// l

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
let sd 
fs.readFile('data.json', 'utf8', (err, data) => {
  if(err){

  }
  else{
    sd = JSON.parse(data)
    // console.log(sd)
  }
});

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
    // const position = { x: 2160, y: 4000 }
    let f = false
    for (x of sd){
          console.log(x,"a")
      if (x.name == name){
          x.id = socket.id
          player = x
          f = true
          players.push(player);
          console.log(`Player joined: ${name} at (${x.x}, ${x.y})`);
          const playerCoordinates = JSON.stringify({ playerId: socket.id, name, x: x.x, y: x.y });
          console.log(`Sending player coordinates: ${playerCoordinates}`);

          
          io.emit('gameState', { players });

          
          console.log(`Current players: ${JSON.stringify(players)}`);
          break

      }
    }
    if (!f){

    const position = { x: 2256, y: 3728 }

    const player = { id: socket.id, name, x: position.x, y: position.y ,motion:"northstanding",Map:"Map",pokemons:[{"pokemon":"rayquaza","level":10}]}; 
    players.push(player);
    console.log(`Player joined: ${name} at (${position.x}, ${position.y})`);

    
    const playerCoordinates = JSON.stringify({ playerId: socket.id, name, x: position.x, y: position.y });
    console.log(`Sending player coordinates: ${playerCoordinates}`);

    
    io.emit('gameState', { players });

    
    console.log(`Current players: ${JSON.stringify(players)}`);
    }
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
    const index = players.findIndex(player => player.id === socket.id);
    // fs.readFile('data.json', 'utf8', (err, data) => {
    // if (err) {
    o = false
    if (players[index]){
      
    sd.forEach(x => {
      if (players[index].name == x.name){
         sd[sd.indexOf(x)]=players[index]
         o = true
      }
    })
    }
    if (!o){

    sd.push(players[index])
    }
      console.log()
        // console.error('Error reading file', err);
        fs.writeFile("data.json", JSON.stringify(sd, null, 2), (err) => {
            if (err) {
                console.error('Error writing file', err);
            } else {
                console.log('File has been written');
            }
        });
    // } else {
        // msg_data = JSON.parse(data).message;
        // console.log('File data:', data);
        // }
    // });
    if (index !== -1) players.splice(index, 1);
    
    
    io.emit('gameState', { players });
    io.emit('disconnected', socket.id );

    
    console.log(`Updated players after disconnect: ${JSON.stringify(players)}`);
  });




















































const battles = []




// battle manager
class wildbattles{
  constructor({playerId,ppokemon,wpokemon}){
    this.playerId = playerId
    this.ppokemon = ppokemon
    this.wpokemon = wpokemon
    // console.log(this.playerId,this.ppokemon,this.wpokemon)
    this.data ={}
    this.stop = false
    this.opHP = wpokemon.HP
    this.myHP = ppokemon.HP
    this.pturn = true


  }
  update_data(){

    // console.log(this.wpokemon.attacks)
    // console.log()

    this.data["opppoki"]=this.wpokemon
    this.data["mypoki"]=this.ppokemon
    this.data["playerId"]=this.playerId
    this.data["stop"]=this.stop
    this.data["OPHP"]=this.opHP
    this.data["MYHP"]=this.myHP
    this.data["TURN"]=this.pturn
  

  }
  senddata(){
    if (this.data["stop"]){
      console.log("a")
    }
    io.emit("gameData",this.data)
    // console.log(this.pturn)

    if ((this.pturn == false)&&(this.wpokemon.HP >0 )&&(this.ppokemon.HP >0)){

          
    // console.log(this.pturn)
      setTimeout(() =>{

      let run =  async function (l){
        let atkdata = await sendmovedata(l.wpokemon.attacks[Math.floor(Math.random() * l.wpokemon.attacks.length)])

        l.evaluate_damage({con:"wild",atk:atkdata})
        return
      }
      run(this)
      },2000)
    }
  }
  evaluate_damage({con,atk}){
    // console.log(atk,con,"l")
    if (con == "my"){

    let damage = (((2*this.ppokemon.level)/5)+2)*atk.power*(this.ppokemon.ATTACK/this.ppokemon.DEFENSE)/50+2
    // console.log(damage)
    this.pturn = false
    this.data = {"msg":`${this.ppokemon.Pokemon} used ${atk.name}..`}
    this.wpokemon.HP -=damage
    this.update_data()
      if (this.wpokemon.HP <=0 ){

      this.stop_battle()
      }else{
        
      this.senddata()
      }

    }
    if (con == "wild"){
    // console.log(atk)
    try{

      let damage = (((2*this.wpokemon.level)/5)+2)*atk.power*(this.wpokemon.ATTACK/this.wpokemon.DEFENSE)/50+2
      console.log(damage)
      this.data["msg"] = `${this.wpokemon.Pokemon} used ${atk.name}..`
      this.pturn = true
      this.ppokemon.HP -=damage
      this.update_data()
      if (this.ppokemon.HP <=0 ){

      this.pturn = false
      this.update_data()
      this.stop_battle()
      }else{
        
      this.senddata()
      }
    }
    catch{
      let damage = 0
      console.log(damage)
      this.data["msg"] = `${this.wpokemon.Pokemon} used ${atk.name}..`
      this.pturn = true
      this.ppokemon.HP -=damage
      this.update_data()
      if (this.wpokemon.HP <=0 ){

      this.stop_battle()
      }else{

      this.senddata()
      }

    }


    }

  }
  stop_battle(){
    if (this.wpokemon.HP <=0 || this.ppokemon.HP <=0){

    this.stop = true
    if (this.wpokemon.HP <=0 ){
    this.data = {"msg":`${this.wpokemon.Pokemon} fainted...`}
    this.data["OPHP"] = 0

    }
    if (this.ppokemon.HP <=0 ){
    this.data = {"msg":`${this.ppokemon.Pokemon} fainted...`}
    this.data["MYHP"] = 0

    }
    this.update_data()
    this.senddata()
    delete battles[this.playerId]
    }
  }
  startbattle(){
    this.data["msg"] = `A wild ${this.wpokemon.Pokemon} appeared.`

      // console.log(this.ppokemon , this.wpokemon) 
    if (this.ppokemon.SPEED <= this.wpokemon.SPEED){      
      this.pturn = false
    }
    this.update_data()
    this.senddata()

    // setTimeout(() =>{
    //   if (!this.stop){

    //   // this.stop = true
    //   this.update_data()
    //   this.senddata()
    //   delete battles[this.playerId]
    //   }


    // }, 30000);

    // io.emit("gameData",this.ppokemon )
    // io.emit("gameData",this.wpokemon )
  }

}

  async function sendmovedata(move){
        // console.log(move)
        const url = `https://pokeapi.co/api/v2/move/${move}/`;

        
        l = fetch(url)
          .then(response => {
            if (!response.ok) {
              throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
          })
          .then(data => {
            
            const moveDetails = {
              name: data.name,
              power: data.power,
              accuracy: data.accuracy,
              pp: data.pp,
              type: data.type.name,
              damage_class: data.damage_class.name,
              effect: data.effect_entries[0]?.short_effect || "No effect",
            };

            
            // console.log(moveDetails);
            return moveDetails
          })
          .catch(error => {
            console.error(`Error fetching move details: ${error}`);
          });
        return l
      }
  socket.on('gamereq', (reqdata) => {
    // console.log(reqdata)
      
      async function sendpokidata(pokemons,con){
            let pokemonData = {}

            pokemonData["playerId"] = reqdata[1]
            pokemonData["con"] = con

      
      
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
              l =await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
                .then(response => {
                  if (!response.ok) {
                    throw new Error('Pokémon not found');
                  }
                  return response.json();
                })
                .then(data => {
                  pokemonData["Pokemon"] = `${data.name}`
                  if (con== "my"){
                  const emeraldSprite = data.sprites.back_default;
                  // console.log("my")
                  pokemonData["img"] = emeraldSprite || 'https://via.placeholder.com/100?text=No+Sprite';
                  }
                  if (con=="wild") {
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
                  // console.log(pokemonData)
                    return pokemonData
                    // return pokemonData
                    // io.emit("gameData",pokemonData )
      
                })
                // console.log(l)
                return l
                // .catch(error => {
                //   console.log('Error: ' + error,pokemon);
      
                // });
                    // console.log(l)
            } else {
              console.log("undefined pokemon")
            }
      
      
          
          }




    if (reqdata.length >=3){
    run =async function (){

        atkdata = await sendmovedata(reqdata[2])
        console.log(atkdata,reqdata,"d")
        if(!atkdata)return
        if(!battles[reqdata[1]])return
        battles[reqdata[1]].evaluate_damage({con:"my",atk:atkdata})

        return
      }
    try{

    run()
    }
    catch (error){console.log(error)}

    return
    }

    else if (reqdata[0] == "wild"){
      async function getRandomPokemon() {
            const minId = 1; // Start of National Dex
            const maxId = 386; // End of Gen 3 Pokémon (Emerald/FireRed)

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
        index = players.findIndex(player => player.id === reqdata[1])
        pokemons = [{"pokemon":pokemon,"level":Math.floor(Math.random() * (20 - 10 + 1)) + 10}]
        if (!players[index])return
        ppokemonD =await sendpokidata([players[index].pokemons[0]],"my")
        opokemonD = await sendpokidata(pokemons,reqdata[0])
        // console.log(ppokemonD,opokemonD)
        battles[ reqdata[1]] = new wildbattles({
          playerId: reqdata[1],
          ppokemon:ppokemonD,
          wpokemon:opokemonD
        })
        battles[reqdata[1]].startbattle()

      }    
      sendopinfo()
    }
      //  if (reqdata[0] == "my"){
      //   index = players.findIndex(player => player.id === reqdata[1])
      //   console.log([players[index].pokemons[0]])
      //   // pokemons = [{"pokemon":pokemon,"level":3}]
      //   // sendpokidata([players[index].pokemons[0]],reqdata[0])


      // }    

 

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
