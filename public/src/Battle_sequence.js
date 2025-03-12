let opponent_pokemon 
let opp_pokemon 
let my_pokemon 
let mypokemon 
const gameoverlay =  document.getElementById("gameOverlay")
let opname = document.getElementById("opname")
let myname = document.getElementById("myname")
const myhealthbar = document.getElementById("myhealthbar")
const ophealthbar = document.getElementById("ophealthbar")
const myhealthbar_ = document.getElementById("myhealthbar_")
const ophealthbar_ = document.getElementById("ophealthbar_")
let ophealth = 0
let myhealth = 0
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

        // opname.style.position= "absolute";
        // console.log(this.name)
        // opname.innerText = opponent_pokemon.name
        // myname.innerText = my_pokemon.name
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
    myhealthbar.style.display = "inline-flex"
    ophealthbar.style.display = "inline-flex"
    





    if (opponent_pokemon){

    opp_pokemon.image =opponent_pokemon.img
    opname.innerText = opponent_pokemon.Pokemon
    ophealthbar.style.top = `${Math.floor(gameoverlay.clientHeight*((opp_pokemon.position.y-(opp_pokemon.position.y*.2))/canvas.height))}px`
    ophealthbar.style.left = `${Math.floor(gameoverlay.clientWidth*((opp_pokemon.position.x-(opp_pokemon.position.x*.9))/canvas.width))}px`
    ophealthbar.style.width = `25vw`
    ophealthbar_.style.width =`${ophealth}%`

    // ophealthbar.style.height = `15vh`
    }
    opp_pokemon.draw()

    if (mypokemon){

    myname.innerText = mypokemon.Pokemon
    my_pokemon.image =mypokemon.img
    myhealthbar.style.top = `${Math.floor(gameoverlay.clientHeight*(my_pokemon.position.y*1.4/canvas.height))}px`
    myhealthbar.style.left = `${Math.floor(gameoverlay.clientWidth*((my_pokemon.position.x*5.5)/canvas.width))}px`
    myhealthbar.style.width = `25vw`
    myhealthbar_.style.width =`${myhealth}%`
    // myhealthbar.style.height = `15vh`
    }
    my_pokemon.draw()

    }


socket.on('gameData', (Data) => {
        // console.log(pokemonData)
    pokidatas =[Data.opppoki,Data.mypoki]
    pokidatas.forEach(pokemonData =>{

    if (pokemonData["playerId"] == playerdata.id){
        if (pokemonData.con == "wild"){


        opponent_pokemon = pokemonData


        if((opponent_pokemon.HP/Data.OPHP)*100>=0){
            ophealth = (opponent_pokemon.HP/Data.OPHP)*100
            // console.log(ophealth)
        // socket.emit('gamereq', ["my",playerdata.id]);
        // console.log(opponent_pokemon)
            // ophealthbar_.style.width =`${ophealth}`
        }
        else{
            // console.log(ophealth)
            ophealth = Math.floor((0/Data.OPHP)*100)
            
        }
        
        }
        if (pokemonData.con == "my"){
            mypokemon = pokemonData
            // console.log(mypokemon)
            attackboxes = document.getElementById("leftcon")
            detailshow = document.getElementById("Attackinfo")
            const buttons = attackboxes.querySelectorAll('button'); 
            if((mypokemon.HP/Data.MYHP)*100>=0){
            myhealth = (mypokemon.HP/Data.MYHP)*100
                // console.log(ophealth)
            // socket.emit('gamereq', ["my",playerdata.id]);
            // console.log(opponent_pokemon)
                // ophealthbar_.style.width =`${ophealth}`
            }
            else{
                // console.log(ophealth)
                myhealth = Math.floor((0/Data.MYHP)*100)
                
            }

            // buttons.forEach((button, index) => {
            //   // const newButton = button.cloneNode(true); 
            //   function handleClick(event) {
            //         console.log(`${button.textContent} clicked!`);
            //   }
            //   button.removeEventListener("click", handleClick);
            //   // button.parentNode.replaceChild(newButton, button); 
            // })
            buttons.forEach((button, index) => {
              function handleClick(event) {
                    // console.log(`${button.textContent} clicked!`);
                    audio = new Audio('https://creatorset-public.s3.us-east-1.amazonaws.com/public-audio/Minecraft+-+Hit+(Sound+Effect).mp3');
                    audio.play();
                    socket.emit('gamereq', ["wild",playerdata.id,button.textContent]);
              }
              // print(1)

              button.textContent = mypokemon.attacks[index] || `---`;
              button.style.display = "block"
              const newButton = button.cloneNode(true); 
              // button.removeEventListener("click", handleClick);
              button.onclick =()=> handleClick();
            }); 
            gamemsgbox = document.getElementById("msg")
            attackboxes.style.display = "gird"
            detailshow.style.display = "block"
            msg.style.display = "none"
            // setTimeout(function() {
            //     battle = false
            //     gamebox.style.display = "none"
            //     myhealthbar.style.display = "none"
            //     ophealthbar.style.display = "none"
            //     started=false
            //     end_battle=true

            //     opponent_pokemon = {}


            //     updatepos()
            // }, 7000);
            
        }
    }

    })   
    if (Data.stop == true){
        battle = false
        gamebox.style.display = "none"
        myhealthbar.style.display = "none"
        ophealthbar.style.display = "none"
        started=false
        end_battle=true

        opponent_pokemon = {}
        updatepos()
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
