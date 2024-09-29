let fps = 0;
let lastTime = Date.now(); // Initialize with the current time
let frameCount = 0;
let fpsInterval = 1000; // Calculate FPS every 1000 milliseconds (1 second)
let lastFpsUpdate = Date.now(); // Initialize with the current time
frames = 0



// const playerimg = new Image();
// playerimg.src = './img/player-.png';



class Sprite{
	constructor({position,velocity,image,type,frames = {max:1,xsize:0,ysize:0,stripe:1}}){
		this.position = position
		this.image = image
		this.frames = {...frames,val:0,elapsed:0}
		this.image.onload = () =>{
			this.width = this.image.width / this.frames.frameCount
			this.height = this.height
		this.type = type
		this.moving = false
		this.motion = "northstanding"
		}

	}
	draw() {
		// console.log(this.position)
		if (this.type == "player"){
			let xval = 0
			if (this.motion.startsWith("south")){
				xval = 0
			}
			if (this.motion.startsWith("north")){
				xval = 1
			}
			if (this.motion.startsWith("west")){
				xval = 2
			}
			if (this.motion.startsWith("east")){
				xval = 3
			}
			// if (this.moving){
			// 	this.frames.val =0
			// }
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				this.position.x,this.position.y,
				this.frames.xsize,this.frames.ysize
				)
			}
		if (this.type == "splayer"){
			let xval = 0
			if (this.motion.startsWith("south")){
				xval = 0
			}
			if (this.motion.startsWith("north")){
				xval = 1
			}
			if (this.motion.startsWith("west")){
				xval = 2
			}
			if (this.motion.startsWith("east")){
				xval = 3
			}
			// if (this.moving){
			// 	this.frames.val =0
			// }
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				this.position.x-(playerdata.x-(Math.floor(480/2)))+1,this.position.y-(playerdata.y-(Math.floor(320/2)))-5,
				this.frames.xsize,this.frames.ysize
				)
			}
			// console.log("drawing..")
			// if(!this.moving)return
			// if (this.frames.max>1){
			// 	this.frames.elapsed++
			// }
			// if (this.frames.elapsed %8 === 0){
			// 		if (this.frames.val < this.frames.max)this.frames.val++
			// 		else{this.frames.val=0}
			// 	}
		}


}

const player = new Sprite({
	position:{
		x:(Math.floor((480/16)/2)*16)+1,
		y:(Math.floor((320/16)/2)*16)-5
	},
	type:"player",
	image:playerimg,
	frames:{
		max:5,
		xsize:15,
		ysize:22
	}
})



function render() {
  	function run(timestamp) {
    	if (true) {
			let currentTime = Date.now();
			// console.log(fps)
			let deltaTime = currentTime - lastTime;
			lastTime = currentTime;
			// Update frame count and time
			frameCount++;
			if (currentTime - lastFpsUpdate > fpsInterval) {
			  fps = Math.round((frameCount * 1000) / (currentTime - lastFpsUpdate));
			  lastFpsUpdate = currentTime;
			  frameCount = 0;
			}
      		if (playerdata != undefined){
			  	animation = [0,1,2]
			  	elapsed = 0
				// player update

				function playerupdate(player) {
					const x = Math.floor((480/16)/2)*16; 
					const y = Math.floor((320/16)/2)*16; 
 
					playermoveimg ={

								"southstanding":[0,0],
								"weststanding":[30,0],
								"eaststanding":[45,0],
								"northstanding":[15,0],

								"southsprinting":[0,22],
								"northsprinting":[15,22],
								"westsprinting":[30,22],
								"eastsprinting":[45,22]

								} 

					coordimg = playermoveimg[player.motion]
					playerimg.onload = () => {
					   
					   ctx.drawImage(
					     playerimg, 
					     0+coordimg[0], 0+(coordimg[1]*frames),   
					     15, 22,   
					     x+1, y-5,     
					     15, 22    
					   );
					   // frames++
					   console.log(animation[frames])
					   // elapsed
					   if (frames>2 ){
					   	frames = 0

					   }
					   else frames++
					 };	
				}
				
				function renderFPS() {
					  ctx.fillStyle = 'black';
					  ctx.font = '16px Arial';
					  ctx.fillText(`FPS: ${fps}`, 10, 20);
					}
			    function loadmap() {
			    	const mapImage = new Image();
			    	mapImage.src = '/map'; 
			    	mapImage.onload = () => {
			    		ctx.drawImage(
			    	    	mapImage, 
				    	    Math.floor((playerdata.x/16)-Math.floor((480/16)/2))*16, Math.floor((playerdata.y/16)-Math.floor((320/16)/2))*16, 
				    	    480,320,
				    	    0, 0, 
				    	    canvas.width, canvas.height
			    	    );
			    	}

			    	try{
				    	player.draw()
				    	if(Object.keys(players)[0])
				    		for (x of Object.keys(players)){
				    			if ((playerdata.x-(Math.floor(480/2))<= players[x].position.x) &&(playerdata.y-(Math.floor(480/2))<= players[x].position.y)){
				    				// console.log(players[x].position["x"])
				    				// console.log(players[x].position["y"])
				    				// players[x].position["x"] =players[x].position["x"]- (Math.floor(480/2))
				    			// players[x].position["y"] =players[x].position["y"]- (Math.floor(320/2)
				    				players[x].draw()	
				    			}
				    		}
				    	else{
				    	// console.log(Object.keys(players).length)
				    	}//players[Object.keys(players)[0]].draw()	
				    		// console.log(Math.floor((playerdata.x/16)-Math.floor((480/16)/2))*16, Math.floor((playerdata.y/16)-Math.floor((320/16)/2))*16 )
				    	//}
				    
				    			// playerupdate(playerdata)


				    }
				    catch{}
				    };
			    loadmap()
			    renderFPS()
			}
      	requestAnimationFrame(run);
    	}
  	}

  run();
}
// Handle receiving game state updates
socket.on('playerupdate', (splayer) => {
  	if (Object.keys(players).includes(splayer.player.id)){
	    players[splayer.player.id].position.x = splayer.player.x
	    players[splayer.player.id].position.y = splayer.player.y
	    players[splayer.player.id].motion = splayer.player.motion
	    players[splayer.player.id].frames.val = splayer.player.val

        
	// players[splayer.player.id].motion = splayer.player.motion
	}
  	if (!areObjectsEqual(splayer.player,playerdata)){
    // console.log(splayer.player.id)
    // console.log(Object.keys(players).length)
    if (Object.keys(players).includes(splayer.player.id))return
    players[splayer.player.id] = new Sprite({
      // type:"player",
      position:{
      x:splayer.player.x,
      y:splayer.player.y
      },
      image:splayerimg,
      frames:{
        max:5,
        xsize:15,
        ysize:22,
        val:0
      }
    })
	players[splayer.player.id].type = "splayer"
	players[splayer.player.id].moving = false
    
  }
  else{
  
    // console.log(players[splayer.player.id])
  }
});
render();