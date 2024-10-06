movement = {
    "up":false,
    "down":false,
    "left":false,
    "right":false,
}

// collision = [[304,288]]

function updatepos(){
    const intervalId = setInterval(() => {
      // console.log(`coord: ${playerdata.x},${playerdata.y}`);
      if(player.moving){
            socket.emit('players_data', playerdata);
            if (player.frames.val < player.frames.max){
                player.frames.val++
                playerdata.val = player.frames.val

            }
            else{
                player.frames.val=0
                playerdata.val=0
        }
        }
      
      if (Object.values(movement).every(value => value === false)) {
        // clearInterval(intervalId);
        // frames =1
        player.frames.val =0
        playerdata.val=0

      }

      if (movement.left == true){
        // frames++
        tile =[playerdata.x-16,playerdata.y]
        includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // console.log(includes,tile,collision)
        if (includes)return
        playerdata.x-=16
        
        player.motion = "westsprinting"
        playerdata.motion = "westsprinting"
        // socket.send(playerdata);

        }

      if (movement.up == true){
        // frames++
        tile =[playerdata.x,playerdata.y-16]
        includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // console.log(includes,tile,collision)
        if (includes)return
        playerdata.y-=16
        
        player.motion = "northsprinting"
        playerdata.motion = "northsprinting"
        // socket.send(playerdata);
        }

      if (movement.down == true){
        // frames++

        tile =[playerdata.x,playerdata.y+16]
        includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // console.log(includes,tile,collision)
        if (includes)return
        playerdata.y+=16
        
        player.motion = "southsprinting"
        playerdata.motion = "southsprinting"
        // socket.send(playerdata);
        }

      if (movement.right == true){
        // frames++

        tile =[playerdata.x+16,playerdata.y]
        includes = collision.some(a => tile.every((v, i) => v === a[i]));
        // console.log(includes,tile,collision)
        if (includes)return
        player.motion = "eastsprinting"
        playerdata.motion = "eastsprinting"
        playerdata.x+=16
        
        // socket.send(playerdata);
        }
        
    }, 190);
}

setTimeout(updatepos, 1000);









window.addEventListener('keydown', function(e) {
    
    switch (e.keyCode) {
        case 37 :  
            // console.log(playerdata.x-16)
            // io.emit('posupdate', playerdata.x+16 )
           // const data = JSON.stringify({ x, y });
            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true

            break;
        case 39:
            // console.log(playerdata.x)
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            // socket.send(playerdata);

            break;
        case 38 :  
            // console.log(playerdata.x)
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
            // console.log(playerdata.x)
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
            // console.log(playerdata.x-16)
            // io.emit('posupdate', playerdata.x+16 )
           // const data = JSON.stringify({ x, y });
            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true

            break;
        case "d":
            // console.log(playerdata.x)
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            // socket.send(playerdata);

            break;
        case "w" :  
            // console.log(playerdata.x)
            movement.up = true
            player.motion = "northstanding"
            playerdata.motion = "northstanding"
            player.moving =true
            playerdata.moving = true
            // playerdata.y-=16

            // console.log("down")
            // socket.send(playerdata);
            break;
        case "s":
            // console.log(playerdata.x)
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
 // // frames++
 //            tile =[playerdata.x-16,playerdata.y]
 //            includes = collision.some(a => tile.every((v, i) => v === a[i]));
 //            // console.log(includes,tile,collision)
 //            if (includes)return
 //            playerdata.x-=16
            
 //            player.motion = "westsprinting"
 //            playerdata.motion = "westsprinting"
            // socket.send(playerdata);
            Object.keys(movement).forEach(v => movement[v] = false)

            movement.left = true
            player.motion = "weststanding"
            playerdata.motion = "weststanding"
            player.moving =true
            playerdata.moving = true

            break;
        case "ArrowRight":
            Object.keys(movement).forEach(v => movement[v] = false)
            movement.right = true
            player.motion = "eaststanding"
            playerdata.motion = "eaststanding"
            player.moving =true
            playerdata.moving = true
            break;
        case "ArrowUp": 
            Object.keys(movement).forEach(v => movement[v] = false) 
     // frames++
            movement.up = true
            player.motion = "northstanding"
            playerdata.motion = "northstanding"
            player.moving =true
            playerdata.moving = true
            break;
        case "ArrowDown":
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
