movement = {
    "up":false,
    "down":false,
    "left":false,
    "right":false,
}
let battle_initiation = false 
let tp_initiation = false 
targetdif = 0
let lastkey = ""


const tptiles = {
    Map: [],
    Littleroottown: [],
    Oldaletown: []
}



// collision = [[304,288]]
// tp = teleporters
// console.log(tp) 
function updatepos(a="n"){
    console.log(a)

    const intervalId = setInterval(() => {
      if (targetdif == 0){
        // _battle = 0

    if ((Math.floor(Math.random() * 11)) == 10){
      if (battle_initiation && end_battle){
        end_battle = false
        battle= true
        battle_initiation =false
        _battle = 0
        clearInterval(intervalId)
        socket.emit('gamereq', ["wild",playerdata.id]);

        console.log("s",playerdata.x,playerdata.y)
        return

       }
   }
   if (playerdata.y%16 !== 0){
        playerdata.y = Math.ceil(playerdata.y/16)*16
   }
   if (playerdata.x%16 !== 0){
        playerdata.x = Math.ceil(playerdata.x/16)*16
   }
   if (tp_initiation){
    // console.log("tp me")
    clearInterval(intervalId)
    tp_initiation = false
    function getcoorfromname(name,m) {
            for (u of teleporters[m]){
                if (u.name == name){
                    return  u.coord
                }
            }
    }
    for (x of teleporters[playerdata.Map]){
        if (JSON.stringify(x.coord) == JSON.stringify([playerdata.x,playerdata.y])){
        // console.log(x.mmap)

           const m = x 
           coord = getcoorfromname(m.tp,m.mmap)

           // console.log(coord)
           let animationProgressCalled = false; 

            gsap.to('#gameOverlay', {
                opacity: 1,
                repeat: 1,
                yoyo: true,
                duration: 0.4,
                onUpdate: function () {
                    const progress = this.progress(); 

                    if (!animationProgressCalled && progress >= 0.5) { 
                        animationProgressCalled = true; 
                        playerdata.Map = m.mmap;
                        playerdata.x = coord[0];
                        playerdata.y = coord[1];
                        // console.log(m.mmap);
                    }
                },
                onComplete: function () {

                    document.getElementById("gameOverlay").style.opacity = 0
                    updatepos("l")
                 }
            });
           // gsap.to('#gameOverlay',{
           //      opacity:1,
           //      repeat:1,
           //      yoyo:true,
           //      duration:.4,
           //      onComplete:function(){
           //          playerdata.Map = m.mmap
           //          playerdata.x = coord[0]
           //          playerdata.y = coord[1]
           //          console.log(m.mmap)
           //          }
           // })
           // console.log(playerdata.Map)
            break
        }
    }
   }
      // console.log(`coord: ${playerdata.x},${playerdata.y}`);
      if(player.moving){
            socket.emit('players_data', playerdata);
            if (player.frames.val < player.frames.max){
                player.frames.val++
                playerdata.val = player.frames.val

            }
            else{
                player.frames.val=0
                playerdata["val"]=0
        }
        }
      
      if (Object.values(movement).every(value => value === false)) {
        // clearInterval(intervalId);
        // frames =1
        player.frames.val =0
        playerdata["val"]=0

      }


      function tile_detect(l){
        try{
              m = [movement.right,movement.left, movement.down,movement.up]
              td = [[16,0],[-16,0],[0,16],[0,-16]]
              for (i of m){
                if (i == true){
                    x = td[m.indexOf(i)]
                    tile = [playerdata.x+x[0],playerdata.y+x[1]]
                    boolean = l.some(a => tile.every((v, i) => v === a[i]));
                    return boolean


                }
              }
          }catch{
            console.log("l")
          }
      }
    

    if(tptiles[playerdata.Map].length ==0){
            for(x of teleporters[playerdata.Map]){
             tptiles[playerdata.Map].push(x.coord)
        }
    }

      boundary = tile_detect(collision[playerdata.Map])
      if(boundary)return
      // battle_initiation = true
      battle_initiation = tile_detect(battle_zone)

      tp_initiation = tile_detect(tptiles[playerdata.Map])
      // if(battle_St)battle = true
      function move(changepos){
        if (battle== true )return  
        boundary = tile_detect(collision[playerdata.Map])
        if(boundary)return
        // if(tp_initiation)return

        let i = 0
        let walkdelay
        walkdelay = setInterval(() => {


        // for (var i = 0; i <=15 ; i++) {
            // console.log(i)
            targetdif = i
            if (targetdif==15){
                targetdif = 0
                clearInterval(walkdelay)
                // console.log("hi")
            }
            if(changepos[1]<0){
                playerdata.y-=1

            }
            else if(changepos[1]>0){
                playerdata.y+=1
            }

            if(changepos[0]<0){
            playerdata.x-=1

            }
            else if(changepos[0]>0){
                playerdata.x+=1
            }

            // console.log(targetdif)
            i++
        // }
        }, 5);
        
      }

      if (movement.left == true && lastkey == "a"){
        // frames++
        // tile =[playerdata.x-16,playerdata.y]
        // includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // // console.log(includes,tile,collision)
        // if (includes)return
        // playerdata.x-=16

        move([-1,0])
        // if(battle= true)return
        
        player.motion = "westsprinting"
        playerdata.motion = "westsprinting"
        // socket.send(playerdata);
        

        }

      if (movement.up == true && lastkey == "w"){
        // frames++
        // tile =[playerdata.x,playerdata.y-16]
        // includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // // console.log(includes,tile,collision)
        // if (includes)return
        
        // playerdata.y-=16
        move([0,-1])
        // if(battle= true)return

        player.motion = "northsprinting"
        playerdata.motion = "northsprinting"
        // socket.send(playerdata);
        
        }

      if (movement.down == true  && lastkey == "s"){
        // frames++

        // tile =[playerdata.x,playerdata.y+16]
        // includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // // console.log(includes,tile,collision)
        // if (includes)return
        // playerdata.y+=16
        move([0,1])
        // if(battle= true)return
        player.motion = "southsprinting"
        playerdata.motion = "southsprinting"
        // socket.send(playerdata);
        
        }

      if (movement.right == true  && lastkey == "d"){
        // console.log("s")
        // frames++

        // tile =[playerdata.x+16,playerdata.y]
        // includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // // console.log(includes,tile,collision)
        // if (includes)return
        move([1,0])
        // if(battle= true)return
        player.motion = "eastsprinting"
        playerdata.motion = "eastsprinting"
        // playerdata.x+=16
     
        
        // socket.send(playerdata);
        }
      // Object.keys(movement).forEach(function (i){

      //       m = {"right":"a","left":"d", "down":"s","up":"w"}
      //       if (lastkey !== m[i]){
      //           movement[i] = false
      //           console.log(lastkey m[i])
      //       }
      // } )

      }

        
    }, 150);
}

setTimeout(updatepos, 1000);









window.addEventListener('keydown', function(e) {
    if (battle== true)return  
    switch (e.keyCode) {
        case 37 :

            Object.keys(movement).forEach(v => movement[v] = false)
            // console.log(playerdata.x-16)
            // io.emit('posupdate', playerdata.x+16 )
           // const data = JSON.stringify({ x, y });
            lastkey = "a"
            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true

            break;
        case 39:
            Object.keys(movement).forEach(v => movement[v] = false)
            // console.log(playerdata.x)
            lastkey = "d"
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            // socket.send(playerdata);

            break;
        case 38 :
        Object.keys(movement).forEach(v => movement[v] = false)  
            // console.log(playerdata.x)
            lastkey = "w"
            movement.up = true
            player.motion = "northstanding"
            playerdata.motion = "northstanding"
            player.moving =true
            playerdata.moving = true
            // playerdata.y-=16

            // console.log("down")
            // socket.send(playerdata);
            break;
        case 40:
            Object.keys(movement).forEach(v => movement[v] = false)
            // console.log(playerdata.x)
            lastkey = "s"
            player.motion = "southstanding"
            playerdata.motion = "southstanding"
            player.moving =true
            playerdata.moving = true
            movement.down = true

            // playerdata.y+=16
            // socket.send(playerdata);
            break;
        }
    switch (e.key) {
        case "a" :
        Object.keys(movement).forEach(v => movement[v] = false)  
            // console.log(playerdata.x-16)
            // io.emit('posupdate', playerdata.x+16 )
           // const data = JSON.stringify({ x, y });
            lastkey = "a"
            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true

            break;
        case "d":
            Object.keys(movement).forEach(v => movement[v] = false)
            // console.log(playerdata.x)
            lastkey = "d"
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            // socket.send(playerdata);

            break;
        case "w" :
        Object.keys(movement).forEach(v => movement[v] = false)  
            // console.log(playerdata.x)
            movement.up = true
            lastkey = "w"
            player.motion = "northstanding"
            playerdata.motion = "northstanding"
            player.moving =true
            playerdata.moving = true
            // playerdata.y-=16

            // console.log("down")
            // socket.send(playerdata);
            break;
        case "s":
            Object.keys(movement).forEach(v => movement[v] = false)
            // console.log(playerdata.x)
            lastkey = "s"
            player.motion = "southstanding"
            playerdata.motion = "southstanding"
            player.moving =true
            playerdata.moving = true
            movement.down = true

            // playerdata.y+=16
            // socket.send(playerdata);

            break;

    }
}, false);
window.addEventListener('keyup', function(e) {
    switch (e.keyCode) {
        case 37:  
            // console.log(playerdata.x)
            movement.left = false

            break;
        case 39:
            // console.log(playerdata.x)
            movement.right = false

            break;
        case 38:  
            // console.log(playerdata.x)
            movement.up = false

            break;
        case 40:
            // console.log(playerdata.x)
            movement.down = false


            break;
    }
    switch (e.key) {
        case "a":  
            // console.log(playerdata.x)
            movement.left = false

            break;
        case "d":
            // console.log(playerdata.x)
            movement.right = false

            break;
        case "w":  
            // console.log(playerdata.x)
            movement.up = false

            break;
        case "s":
            // console.log(playerdata.x)
            movement.down = false


            break;
    }
}, false);



window.addEventListener('message', function(event) {



    // try{
    //     if(player.moving){
    //             socket.emit('players_data', playerdata);
    //             if (player.frames.val < player.frames.max)player.frames.val++
    //             else{player.frames.val=0}
    //         }
          
    //       if (Object.values(movement).every(value => value === false)) {
    //         // clearInterval(intervalId);
    //         // frames =1
    //         player.frames.val =0
    //       }
    // }
    // catch{}
    switch (event.data.key) {
        case "ArrowLeft":
            lastkey = "a"
            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true
 //            lastkey = "a"
 //            move([-1,0])  
 // // // frames++
 // //            tile =[playerdata.x-16,playerdata.y]
 // //            includes = collision.some(a => tile.every((v, i) => v === a[i]));
 // //            // console.log(includes,tile,collision)
 // //            if (includes)return
 // //            playerdata.x-=16
            
 // //            player.motion = "westsprinting"
 // //            playerdata.motion = "westsprinting"
 //            // socket.send(playerdata);
 //            Object.keys(movement).forEach(v => movement[v] = false)

 //            movement.left = true
 //            player.motion = "weststanding"
 //            playerdata.motion = "weststanding"
 //            player.moving =true
 //            playerdata.moving = true

            break;
        case "ArrowRight":
            lastkey = "d"
            
            Object.keys(movement).forEach(v => movement[v] = false)
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            break;
        case "ArrowUp":
            lastkey = "w"
            
            Object.keys(movement).forEach(v => movement[v] = false) 
     // frames++
            movement.up = true
            player.motion = "northstanding"
            playerdata.motion = "northstanding"
            player.moving =true
            playerdata.moving = true
            break;
        case "ArrowDown":
            lastkey = "s"
            
            Object.keys(movement).forEach(v => movement[v] = false)
            player.motion = "southstanding"
            playerdata.motion = "southstanding"
            player.moving =true
            playerdata.moving = true
            movement.down = true
            // socket.send(playerdata);
            break;
        case 90:
            if(text.doZ()){

            }else if(player.doZ()){

            }
            
            break;
        case 88:
            player.doX();
            break;
        }
}, false);

window.addEventListener('message', function(e) {


    if (e.data.key == "stop" && movement.up != false ){
        movement.up = false
    } 

    if (e.data.key == "stop" && movement.down != false ){

        movement.down = false

    } 
    if (e.data.key == "stop" && movement.left != false ){
        movement.left = false

    } 
    if (e.data.key == "stop" && movement.right != false ){
        movement.right = false

    } 
    
}, false);