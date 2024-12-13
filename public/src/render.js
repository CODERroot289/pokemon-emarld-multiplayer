let fps = 0;
let lastTime = Date.now(); 
let frameCount = 0;
let fpsInterval = 1000; 
let lastFpsUpdate = Date.now(); 
frames = 0
resx = 0
resy = 0



Maps = {
		Map: new Image(),
		Littleroottown: new Image(),
		Oldaletown: new Image()
}
Maps.Map.src = `/map?name=Map.png`; 
Maps.Littleroottown.src = `/map?name=Littleroottown.png`; 
Maps.Oldaletown.src = `/map?name=Oldaletown.png`; 


boundarymoment =false
const wx = 480
const wy = 320
sboundarymoment ={
	x:false,
	y:false
}
battle = false
_battle = 0
end_battle = true
let started = false


let limitfps = 30; 
let now, then, interval, delta;

interval = 1000 / limitfps; 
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
			  
			}
		}
	draw() {
		

		if (this.type == "player"){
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
			
			
			
			
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				this.position.x+this.ox,this.position.y+this.oy,
				this.frames.xsize,this.frames.ysize
				)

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
			
			

			
			
			
			

			
			
			
			
			

			
			
			
			

			
			
			
			
			

			
			if (chatmsg !=""){
			console.log(chatmsg)
			ctx.fillStyle = 'black';
			ctx.font = '10px Arial';
			ctx.textAlign = 'center';
			if (chatmsg.split(":")[0] == this.name){
				ctx.fillText(`${chatmsg.split(":")[1]}`, this.position.x-(playerdata.x-(Math.floor(wx/2)))+5,this.position.y-(playerdata.y-(Math.floor(wy/2)))-5+this.frames.ysize+-4);
			}
			
			}
			
			
			
			
			

			
			
			
			
			
			
			
			ctx.drawImage(
				this.image,
				xval*15,
				this.frames.val*22,
				this.frames.xsize,this.frames.ysize,
				(this.position.x-(playerdata.x-(Math.floor(wx/2)))+1),(this.position.y-(playerdata.y-(Math.floor(wy/2)))-5),
				this.frames.xsize,this.frames.ysize
				)
			ctx.fillStyle = 'black';
			ctx.font = '10px Arial';
			ctx.textAlign = 'center';

			
				


			sboundary_moment(false)
			
			ctx.fillText(`${this.name}`, this.position.x-(playerdata.x-(Math.floor(wx/2)))+8,this.position.y-(playerdata.y-(Math.floor(wy/2)))-5+this.frames.ysize+8);
			}
			
			
			
			
			
			
			
			
			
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
				

				// function playerupdate(player) {
				  		
				// 	const x = Math.floor((wx/16)/2)*16; 
				// 	const y = Math.floor((wy/16)/2)*16; 
 
				// 	playermoveimg ={

				// 				"southstanding":[0,0],
				// 				"weststanding":[30,0],
				// 				"eaststanding":[45,0],
				// 				"northstanding":[15,0],

				// 				"southsprinting":[0,22],
				// 				"northsprinting":[15,22],
				// 				"westsprinting":[30,22],
				// 				"eastsprinting":[45,22]

				// 				} 

				// 	coordimg = playermoveimg[player.motion]
				// 	playerimg.onload = () => {
					   
				// 	   ctx.drawImage(
				// 	     playerimg, 
				// 	     0+coordimg[0], 0+(coordimg[1]*frames),   
				// 	     15, 22,   
				// 	     x+1, y-5,     
				// 	     15, 22    
				// 	   );
					   
				// 	   console.log(animation[frames])
					   
				// 	   if (frames>2 ){
				// 	   	frames = 0

				// 	   }
				// 	   else frames++
				// 	 };	
				// }
				
				function renderFPS() {
					  ctx.fillStyle = 'black';
					  ctx.font = '16px Arial';
					  ctx.textAlign = 'left';
					  ctx.fillText(`FPS: ${fps}`, 10, 20);
					}
			 

			 function loadmap() {
			 			ctx.imageSmoothingEnabled = false;
			 			ctx.clearRect(0, 0, canvas.width, canvas.height);
					 	// console.log(playerdata.Map)
					 	let mapImage = Maps[playerdata.Map]
					 		// console.log("|",playerdata.Map.toString(),"|")
					 	// if (playerdata.Map.toString() === "function map() { [native code] }"){
					 		// playerdata.Map ="Map"
					 		// mapImage = Maps["Map"]
					 		// console.log(mapImage)
					 	// }
					 	// if (mapImage)return
			 			// ctx.rect(0, 0, canvas.width, canvas.height);
			 			// ctx.fillStyle = "black";
						// ctx.fill();
			    	
			    	resx = mapImage.width
			    	resy = mapImage.height
			    	lx= ((playerdata.x/16)-(wx/16)/2)*16
			    	ly= ((playerdata.y/16)-(wy/16)/2)*16
			    	




			    	ctx.drawImage(
			    	    	mapImage, 
				    	    lx,ly, 
				    	    wx,wy,
				    	    0, 0, 
				    	    canvas.width, canvas.height
			    	 );

			    	try{
			    		player.type= "player"
				    	player.draw()
				    	if(Object.keys(players)[0])
				    		for (x of Object.keys(players)){
				    			if ((playerdata.x-(Math.floor(wx/2))<= players[x].position.x) &&(playerdata.y-(Math.floor(wx/2))<= players[x].position.y)&&(players[x].Map == playerdata.Map)){	    				
				    			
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

				  	async function animateTobattle(){

								// console.log("idknotme",_battle);
					  		if (_battle == 0){

							  	gsap.to('#gameOverlay',{
							  		opacity:1,
							  		repeat:3,
							  		yoyo:true,
							  		duration:.39,
							  		onComplete:function(){
										  started = true
										  // console.log("idknotme",started);
										}

							  	})

							  	_battle+=1
					  		}
				  	}
				  		runbattle = async function() {
				  			await animateTobattle()
				  			if (started ==true ){
							  	// console.log("idknotme",started,"s");
									 render_battle()
				  			}
				  		}

				  		runbattle()

				  	// else {
				  	// 	// ctx.clearRect(0, 0, canvas.width, canvas.height);
						// console.log("hi")
						// 	// 	render_battle()
				  	// 	 loadmap()
				  		
				  	// }
				  	
				  }
				  else{

				  	  // ctx.clearRect(0, 0, canvas.width, canvas.height);

			
						// await	render_battle()
				  	 loadmap()
				  }
			    renderFPS()
			}
      	requestAnimationFrame(run);

    	}
  	}
  	


setTimeout(run, 1000);

  
}

socket.on('playerupdate', (splayer) => {
  	if (Object.keys(players).includes(splayer.player.id)){
	    players[splayer.player.id].position.x = splayer.player.x
	    players[splayer.player.id].position.y = splayer.player.y
	    players[splayer.player.id].motion = splayer.player.motion
	    players[splayer.player.id].frames.val = splayer.player.val
	    players[splayer.player.id].msg = splayer.player.msg
	    players[splayer.player.id].name = splayer.player.name
	    players[splayer.player.id].Map = splayer.player.Map

        
	
	}
  	if (!areObjectsEqual(splayer.player,playerdata)){
    
    
    if (Object.keys(players).includes(splayer.player.id))return
    players[splayer.player.id] = new Sprite({
      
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
  
    
  }
});
render();