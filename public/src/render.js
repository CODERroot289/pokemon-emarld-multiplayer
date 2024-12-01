let fps = 0;
let lastTime = Date.now(); // Initialize with the current time
let frameCount = 0;
let fpsInterval = 1000; // Calculate FPS every 1000 milliseconds (1 second)
let lastFpsUpdate = Date.now(); // Initialize with the current time
frames = 0
resx = 0
resy = 0



boundarymoment =false
const wx = 480
const wy = 320
sboundarymoment ={
	x:false,
	y:false
}
battle = false
_battle = 0
let started = false
// const playerimg = new Image();
// playerimg.src = './img/player-.png';
let limitfps = 30; // Desired fps
let now, then, interval, delta;

interval = 1000 / limitfps; // Interval between frames
then = Date.now();

function sboundary_moment(con){
		Object.keys(sboundarymoment).forEach(v => sboundarymoment[v] = con)
	}


class Sprite{
	constructor({position,velocity,image,name,type,frames = {max:1,xsize:0,ysize:0,stripe:1}}){
		this.position = position
		this.image = image
		this.frames = {...frames,val:0,elapsed:0}
		this.image.onload = () =>{
			this.width = this.image.width / this.frames.frameCount
			this.height = this.height
		this.type = type
		this.moving = false
		this.motion = "northstanding"
		this.msg = ""
		this.name = name
		this.ox = 0
		this.oy = 0
		}

	}
	updatepval(con,pd){

			this.ox = 0
			this.oy = 0
			if (con == true){
				
				this.ox= Math.floor((pd.x/16)-Math.floor((wx/16)/2))*16
			  this.oy=  Math.floor((pd.y/16)-Math.floor((wy/16)/2))*16
			  
			  if (this.ox<0){
			  	this.ox = this.ox
			  }
			  else if (this.ox>(resx-wx)){
			  	this.ox-=resx-wx
			 
			  }
			  else this.ox = 0
			  

			  if (this.oy<0){
			  	this.oy =this.oy
			  	
			  }
			  else if (this.oy>(resy-wy)){
			  	this.oy-=resy-wy


			  }
			  else this.oy = 0
			  boundarymoment = false
			  // console.log(this.ox,this.oy)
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
			this.updatepval(boundarymoment,playerdata)
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				this.position.x+this.ox,this.position.y+this.oy,
				this.frames.xsize,this.frames.ysize
				)
			if (chatmsg !=""){

			ctx.fillStyle = 'black';
			ctx.font = '10px Arial';
			ctx.textAlign = 'center';
			ctx.fillText(`${chatmsg.split(":")[1]}`, this.position.x+5+this.ox,this.position.y+-4+this.oy);
			
			}
			// console.log(this.frames.val)

			}
		if (this.type == "splayer"){
			let xval = 0
			if (this.motion == undefined)this.motion = "north"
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
			let pd ={} 
			Object.assign(pd,playerdata)

			// console.log(this.ox,this.oy)
			//   console.log((this.position.x-(playerdata.x-(Math.floor(wx/2)))+1)-this.ox,(this.position.y-(playerdata.y-(Math.floor(wy/2)))-5)-this.oy)
			// }let pdx = playerdata.x
			// let pdy = playerdata.y
			// let pdx = playerdata.x
			if (pd.x%16 > 0 && sboundarymoment.x == true){

				// console.log(pd.x,(Math.floor(pd.x/16)+1)*16)
				pd.x =(Math.floor(pd.x/16)+1)*16
			}
			if (pd.y%16 > 0 && sboundarymoment.y == true){

				// console.log(pd.y,(Math.floor(pd.y/16)+1)*16)
				pd.y =(Math.floor(pd.y/16)+1)*16
			}
			// }
			// if (pd.x%16 > 8 && sboundarymoment == true){

			// 	console.log(pd.x,16-pd.x%16)
			// 	pd.x += 16-pd.x%16
			// }
			// if (pd.y%16 <= 8 && sboundarymoment == true){

			// 	pd.y += pd.y%16
			// }
			// // }
			// if (pd.y%16 > 8 && sboundarymoment == true){

			// 	pd.y +=16-pd.y%16
			// }
			if (sboundarymoment.x == true && sboundarymoment.y == true)this.updatepval(true,pd)
			else if(sboundarymoment.x == true)this.updatepval(sboundarymoment.x,pd)
			else if(sboundarymoment.y == true)this.updatepval(sboundarymoment.y,pd)
			else this.updatepval(false,pd)
			// this.updatepval(sboundarymoment.y,pd)
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				(this.position.x-(pd.x-(Math.floor(wx/2)))+1)+this.ox,(this.position.y-(pd.y-(Math.floor(wy/2)))-5)+this.oy,
				this.frames.xsize,this.frames.ysize
				)
			ctx.fillStyle = 'black';
			ctx.font = '10px Arial';
			ctx.textAlign = 'center';

			// if (this.name == chatmsg.split(":")[0]){
				// ctx.fillText(`${chatmsg.split(":")[1]}`, this.position.x+5+this.ox,this.position.y+-4+this.oy);


			sboundary_moment(false)
			// }
			ctx.fillText(`${this.name}`, this.position.x-(pd.x-(Math.floor(wx/2)))+8+this.ox,this.position.y-(pd.y-(Math.floor(wy/2)))-5+this.frames.ysize+8+this.oy);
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
		x:(Math.floor((wx/16)/2)*16)+1,
		y:(Math.floor((wy/16)/2)*16)-5
	},
	type:"player",
	name: playerName,
	image:playerimg,
	motion:"",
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
			
			let deltaTime = currentTime - lastTime;
			lastTime = currentTime;
			
			frameCount++;
			if (currentTime - lastFpsUpdate > fpsInterval) {
			  fps = Math.round((frameCount * 1000) / (currentTime - lastFpsUpdate));
			  lastFpsUpdate = currentTime;
			  frameCount = 0;
			}
      		if (playerdata != undefined){
			  	animation = [0,1,2]
			  	elapsed = 0
				

				function playerupdate(player) {
				  		
					const x = Math.floor((wx/16)/2)*16; 
					const y = Math.floor((wy/16)/2)*16; 
 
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
					   
					   console.log(animation[frames])
					   
					   if (frames>2 ){
					   	frames = 0

					   }
					   else frames++
					 };	
				}
				
				function renderFPS() {
					  ctx.fillStyle = 'black';
					  ctx.font = '16px Arial';
					  ctx.textAlign = 'left';
					  ctx.fillText(`FPS: ${fps}`, 10, 20);
					}
			 function render_battle(){
			 	const battle_bg = new Image();
			 	battle_bg.src = './battle-arenas/grass.png'; 
			 	battle_bg.onload = () => {
			    		ctx.drawImage(
			    	    	battle_bg, 
				    	    0,0, 
				    	    battle_bg.width,battle_bg.height ,
				    	    0, 0, 
				    	    canvas.width, canvas.height- (battle_bg.height*.80)
			    	    );
			    	}
			   // console.log(battle_bg.height*.80)
			 	const overlay_message = new Image();
			 	overlay_message.src = './Battle/overlay_message.png'; 
				overlay_message.onload = () => {
			    		ctx.drawImage(
			    	    	overlay_message, 
				    	    0,0, 
				    	    overlay_message.width,overlay_message.height ,
				    	    0, canvas.height- (battle_bg.height*.80), 
				    	    canvas.width, canvas.height- (canvas.height- (battle_bg.height*.80))
			    	    );
			    	}

			 }

			 function loadmap() {





			    	const mapImage = new Image();
			    	mapImage.src = '/map'; 
			    	resx = mapImage.width
			    	resy = mapImage.height
			    	lx= ((playerdata.x/16)-(wx/16)/2)*16
			    	ly= ((playerdata.y/16)-(wy/16)/2)*16
			    	if (lx<0){

			    		boundarymoment = true

			    		sboundarymoment.x = true

			    		lx=0

			    	}
			    	if(ly<0){
			    		boundarymoment = true
			    		sboundarymoment.y = true

			    		// console.log(ly)
			    		ly=0
			    	}

			    	if(lx>(mapImage.width-wx)){
			    		boundarymoment = true
			    		// sboundary_moment(true)
			    		sboundarymoment.x = true

			    		lx=(mapImage.width-wx)
			    		// console.log(lx)
			    	}
			    	if(ly>((mapImage.height-wy))){
			    		boundarymoment = true

			    		sboundarymoment.y = true

			    		ly=(mapImage.height-wy)
			    		// console.log(ly)
			    	}
			    	// else{console.log(ly,lx,mapImage.width,mapImage.height)}




			    	mapImage.onload = () => {
			    		ctx.drawImage(
			    	    	mapImage, 
				    	    lx,ly, 
				    	    wx,wy,
				    	    0, 0, 
				    	    canvas.width, canvas.height
			    	    );
			    	}

			    	try{
			    		player.type= "player"
				    	player.draw()
				    	if(Object.keys(players)[0])
				    		for (x of Object.keys(players)){
				    			if ((playerdata.x-(Math.floor(wx/2))<= players[x].position.x) &&(playerdata.y-(Math.floor(wx/2))<= players[x].position.y)){
				    				
				    				
				    				
				    			
				    				players[x].draw()	
				    			}
				    		}
				    	else{
				    	
				    	}
				    		
				    	
				    
				    			


				    }
				    catch(e){console.log(e)}
				  };
      	now = Date.now();
		    delta = now - then;



				  if (battle == true){


				  		if (_battle == 0){

						  	gsap.to('#gameOverlay',{
						  		opacity:1,
						  		repeat:3,
						  		yoyo:true,
						  		onComplete:function(){
									  console.log("idknotme");
									  started = true
									}

						  	})

						  	_battle+=1
				  		}
				  	if (started ==true){
								render_battle()

				  	}
				  	else {
				  		loadmap()
				  		// console.log(started)
				  	}
					//	console.log("hi")
				  	// return
				  }
				  else{

				  
				  	loadmap()
				  }
			    renderFPS()
			}
      	requestAnimationFrame(run);

    	}
  	}
  	


setTimeout(run, 1000);

  // run();
}
// Handle receiving game state updates
socket.on('playerupdate', (splayer) => {
  	if (Object.keys(players).includes(splayer.player.id)){
	    players[splayer.player.id].position.x = splayer.player.x
	    players[splayer.player.id].position.y = splayer.player.y
	    players[splayer.player.id].motion = splayer.player.motion
	    players[splayer.player.id].frames.val = splayer.player.val
	    players[splayer.player.id].msg = splayer.player.msg
	    players[splayer.player.id].name = splayer.player.name

        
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
      name: "lol",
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