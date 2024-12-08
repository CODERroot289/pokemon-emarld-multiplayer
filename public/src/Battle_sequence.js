let opponent_pokemon 
let opp_pokemon 
let my_pokemon 
let mypokemon 

class Show_pokemon{
    constructor({position,image = "",name = "",insize={x:0,y:0}}){
        this.position = position
        this.image = image
        this.name = name
        this.insize = insize
    }
    draw(){
        if (this.image == "")return
        // console.log("hi")
        const pokeimg = new Image();
        pokeimg.src = this.image
        // pokeimg.onload = () => {
        ctx.drawImage(
            pokeimg, 
            0,0, 
            pokeimg.width,pokeimg.height ,
            // 0, 0, 
            // canvas.width, canvas.height
            this.position.x, this.position.y, 
            pokeimg.width+this.insize.x, pokeimg.height+this.insize.y
        );
    // }

    }
}

opp_pokemon = new Show_pokemon({
    position:{
        x:300,
        y:60
    },
    // image:opponent_pokemon.img,

})
my_pokemon = new Show_pokemon({
    position:{
        x:50,
        y:120
    },
    insize:{
        x:100,
        y:100
    }


})

const battle_bg = new Image();
battle_bg.src = './battle-arenas/grass.png'; 
function render_battle(){
    gameoverlay =  document.getElementById("gameOverlay")
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
        	battle_bg, 
       	    0,0, 
       	    battle_bg.width,battle_bg.height ,
       	    0, 0, 
       	    canvas.width, canvas.height- (battle_bg.height*.80)
        );


    gamebox = document.getElementById("gamebox")
    gamebox.style.display = "inline-flex"
    gamemsgbox = document.getElementById("msg")
    gamebox.style.display = "inline-flex"
    // console.log(opponent_pokemon)
    if (opponent_pokemon){

    opp_pokemon.image =opponent_pokemon.img
    }
    opp_pokemon.draw()

    if (mypokemon){

    my_pokemon.image =mypokemon.img
    }
    my_pokemon.draw()

    }


socket.on('gameData', (pokemonData) => {
        // console.log(pokemonData)
    if (pokemonData["playerId"] == playerdata.id){
        if (pokemonData.con == "wild"){

        console.log(opponent_pokemon)
        opponent_pokemon = pokemonData
        socket.emit('gamereq', ["my",playerdata.id]);
        }
        if (pokemonData.con == "my"){
            console.log(mypokemon)
            mypokemon = pokemonData

            setTimeout(function() {
                battle = false
                gamebox = document.getElementById("gamebox")
                gamebox.style.display = "none"
                started=false
                end_battle=true
                opponent_pokemon = {}

                console.log(tc)
                updatepos()
            }, 7000);
            
        }
    }


  // console.log('Game state received:', gameState);


});



// gameState.players.forEach(player => {
//     // console.log(socket.id == player.id)
//     // console.log(player)
//     if(socket.id == player.id){
//       playerdata = player
//       playerdata.val = 0
//       playerdata.name = playerName
//       playerdata.msg = chatmsg


//       // render()
//     }
//     // console.log(`Player: ${player.name}, X: ${player.x}, Y: ${player.y}`);
//   });



// gameoverlay =  document.getElementById("gameOverlay")
// gamebriefbox = document.getElementById("gamebriefbox")
// let borderw = 10
// Object.assign(gamebriefbox.style, {
//       backgroundColor: "#e6f0e4", // Light green/gray background
//       color: "#000", // Black text
//       border: `${borderw}px solid #497949`, // Outer green border
//       borderRadius: "8px", // Rounded corners
//       padding: "16px", // Spacing inside
//       width: "fit-content",
//       fontFamily: "'Courier New', Courier, monospace", // Pixel-like font
//       textAlign: "center",
//       boxShadow: "inset -1px -1px 0 #315c31, inset 1px 1px 0 #315c31", // Inner shadow for pixel effect
//       margin: "20px auto", // Center alignment
//     });
// gamebriefbox.style.height = `${(gameoverlay.clientHeight*.19)}px`
// gamebriefbox.style.width = `${gameoverlay.clientWidth- (5*borderw)}px`
// gamebriefbox.style.top = `${(gameoverlay.clientHeight*.69)}px`

// gamebriefbox.style.height = `${gameoverlay.clientHeight- (gameoverlay.clientHeight- (battle_bg.height*.90))}px`
// console.log(`${gameoverlay.width}px`, `${gameoverlay.height- (gameoverlay.height- (battle_bg.height*.80))}px`)




// gamebriefbox.height = canvas.height- (canvas.height- (battle_bg.height*.80))
// const overlay_message = new Image();
// overlay_message.src = './Battle/overlay_message.png'; 
// overlay_message.onload = () => {
//   		ctx.drawImage(
//   	    	overlay_message, 
//     	    0,0, 
//     	    overlay_message.width,overlay_message.height ,
//     	    0, canvas.height- (battle_bg.height*.80), 
//     	    canvas.width, canvas.height- (canvas.height- (battle_bg.height*.80))
//   	    );
//   	}
