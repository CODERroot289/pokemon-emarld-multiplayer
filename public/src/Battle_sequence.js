function res_b(){

opponent_pokemon = undefined
opp_pokemon = undefined
my_pokemon = undefined
mypokemon = undefined
gameoverlay =  document.getElementById("gameOverlay")
opname = document.getElementById("opname")
myname = document.getElementById("myname")
myhealthbar = document.getElementById("myhealthbar")
ophealthbar = document.getElementById("ophealthbar")
myhealthbar_ = document.getElementById("myhealthbar_")
ophealthbar_ = document.getElementById("ophealthbar_")
ophealth = 0
myhealth = 0
stop = true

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


}
audio = new Audio('https://creatorset-public.s3.us-east-1.amazonaws.com/public-audio/Minecraft+-+Hit+(Sound+Effect).mp3');

class Show_pokemon{
    constructor({position,image = "",name = "",insize={x:0,y:0}}){
        this.position = position
        this.image = image
        this.pokeimg = new Image();
        this.posy = position.y

        this.name = name
        this.insize = insize

    }
    draw(){
        if (this.image == "")return
        // console.log("hi")

        this.pokeimg.src = this.image
        // this.pokeimg.onload = () => {
        ctx.drawImage(
            this.pokeimg, 
            0,0, 
            this.pokeimg.width,this.pokeimg.height ,
            // 0, 0, 
            // canvas.width, canvas.height
            this.position.x, this.posy, 
            this.pokeimg.width+this.insize.x, this.pokeimg.height+this.insize.y
        );

        // opname.style.position= "absolute";
        // console.log(this.name)
        // opname.innerText = opponent_pokemon.name
        // myname.innerText = my_pokemon.name
    // }

    }
}

res_b()


const battle_bg = new Image();
battle_bg.src = './battle-arenas/grass.png'; 
function render_battle(){
    stop = true
    gameoverlay.style.opacity = 0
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
    if(opponent_pokemon.Pokemon){
        opname.innerText = opponent_pokemon.Pokemon[0].toUpperCase()+opponent_pokemon.Pokemon.slice(1)+"\tlvl:"+opponent_pokemon.level
    }
    else{
        opname.innerText = opponent_pokemon.Pokemon+"\tlvl:"+opponent_pokemon.level

    }
    ophealthbar.style.top = `${Math.floor(gameoverlay.clientHeight*((opp_pokemon.position.y-(opp_pokemon.position.y*.2))/canvas.height))}px`
    ophealthbar.style.left = `${Math.floor(gameoverlay.clientWidth*((opp_pokemon.position.x-(opp_pokemon.position.x*.9))/canvas.width))}px`
    ophealthbar.style.width = `25vw`
    ophealthbar_.style.width =`${ophealth}%`

    // ophealthbar.style.height = `15vh`
    }
    opp_pokemon.draw()

    if (mypokemon){

    if(mypokemon.Pokemon instanceof String){
        myname.innerText = mypokemon.Pokemon[0].toUpperCase()+mypokemon.Pokemon.slice(1) +"\tlvl:"+mypokemon.level
    }
    else{

        myname.innerText = mypokemon.Pokemon+"\tlvl:"+mypokemon.level
    }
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
            if (ophealth != 0 &&ophealth != (opponent_pokemon.HP/Data.OPHP)*100){
                audio.play()
            }
            ophealth = (opponent_pokemon.HP/Data.OPHP)*100
            // console.log(ophealth)

        // socket.emit('gamereq', ["my",playerdata.id]);
        // console.log(opponent_pokemon)
            // ophealthbar_.style.width =`${ophealth}`
        }
        else{
            console.log(ophealth)
            ophealth = Math.floor((0/Data.OPHP)*100)
            stop = false
            
        }
        
        }
        if (pokemonData.con == "my"){
            mypokemon = pokemonData
            // console.log(mypokemon)
            attackboxes = document.getElementById("leftcon")
            msgg = document.getElementById("Attackinfo")
            rightcon = document.getElementById("rightcon")
            detailshow = document.getElementById("Attackinfo")
            const buttons = attackboxes.querySelectorAll('button'); 
            if (Data.msg != "" || Data.TURN == false){
                console.log(Data.TURN,"sd")
                attackboxes.style.display = "none"
                rightcon.style.display = "none"
                msgg.textContent = Data.msg
                msgg.style.width = "100vw"


            }
            if (Data.TURN == true){
            setTimeout(() =>{

                console.log(Data.msg)
                msgg.textContent = ""
                attackboxes.style.display = "grid"
                rightcon.style.display = "grid"
                msgg.style.width = "20vw"

              }, 3000);
              }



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
                stop = false
                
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
                    if (button.textContent == "---")return
                    audio.play();
                    attackboxes.style.display = "none"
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

console.log(Data,"--")
if (Data.stop == true){
    console.log(Data.stop,"---")
        
        // console.log(Data.length<=1 ,(((opponent_pokemon.HP/Data.OPHP)*100)<=0 || ((mypokemon.HP/Data.MYHP)*100)<=0))
        console.log("a-----------")
        r = setInterval(()=>{
            // console.log(a)
        function __o(){
        if(!opponent_pokemon){
            clearInterval(r)
            return
        }
        // if(!opponent_pokemon.pokeimg){
        //     clearInterval(r)
        //     return
        // }
        // if(opponent_pokemon.length <= 0){
        //     clearInterval(r)
        //     return
        // }
        try{

        if (opp_pokemon.pokeimg.height == 0){
            if ((Data.stop == true)&&(battle == true) && (stop == true)){
                    setTimeout(()=>{
                    gamebox.style.display = "none"
                    myhealthbar.style.display = "none"
                    ophealthbar.style.display = "none"
                // console.log(Data.stop)
                    
                    updatepos("p")
                    battle = false

                    started=false
                    opp_pokemon.posy =60
                    end_battle=true
                    opponent_pokemon = {}
                    res_b()
                    stop = true
                    clearInterval(r)
                    opp_pokemon.pokeimg.height =96
           
                    return
                },2000)
            }
            delete Data.stop
            clearInterval(r)
            return

        }
        }
        catch {
            clearInterval(r)
            return
        }
        if (Data.stop == true){

        opp_pokemon.pokeimg.height -=1
        opp_pokemon.posy +=1
        }
        }
        function __m(){
        if(!my_pokemon){
            clearInterval(r)
            return
        }
        // if(!opponent_pokemon.pokeimg){
        //     clearInterval(r)
        //     return
        // }
        // if(opponent_pokemon.length <= 0){
        //     clearInterval(r)
        //     return
        // }
        try{

            if (my_pokemon.pokeimg.height == 0){
            if ((Data.stop == true)&&(battle == true) && (stop == true)){
                    setTimeout(()=>{

                    gamebox.style.display = "none"
                    myhealthbar.style.display = "none"
                    ophealthbar.style.display = "none"
                // console.log(Data.stop)
                    
                    updatepos("p")
                    battle = false

                    started=false
                    my_pokemon.posy =60
                    end_battle=true
                    mypokemon = {}
                    res_b()
                    stop = true
                    clearInterval(r)
                    my_pokemon.pokeimg.height =96
           
                    return
                    },2000)
            }
            delete Data.stop
            clearInterval(r)
            return

        

        }
        }
        catch {
            clearInterval(r)
            return
        }
        if (Data.stop == true){

        my_pokemon.pokeimg.height -=1
        my_pokemon.posy +=1
        }
        }
        async function _(){
            if (Data.opppoki.HP<=0)await __o()
            else await __m()
            // if (stop == true){
                
            // opp_pokemon.pokeimg.height =96
            // }
        }
        _()
        },15)
        // gamebox.style.display = "none"
        // myhealthbar.style.display = "none"
      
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
