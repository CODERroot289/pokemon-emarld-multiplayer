const socket = io(); // Initialize WebSocket connection

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Prompt for player name and send to server
// const playerName = prompt("Enter your name:");
// data = {}



function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}
let playerdata
if (getCookie("Data") === undefined){

playerName = prompt("Please enter your name", "");
setCookie("Data",playerName,10000)
}else{
    playerName = getCookie("Data")
    console.log(playerName )
}
console.log(playerName )


// const playerName = idk"




// let playerName = prompt("Please enter your name:");

if (playerName) {
    const wordCount = playerName.length;
    console.log(wordCount)
    if (wordCount > 12) {
        alert(`Your input exceeds the word limit! You entered ${wordCount} words. Please try again.`);
        location.reload()
    } 
}
socket.emit('setName', playerName);
const playerimg = new Image();
playerimg.src = './img/player-.png';
const splayerimg = new Image();
splayerimg.src = './img/player-.png';
players = {}

// Load the map image
function areObjectsEqual(obj1, obj2) {
    // Check if both are objects
    if (typeof obj1 !== 'object' || typeof obj2 !== 'object' || obj1 === null || obj2 === null) {
        return false;
    }

    // Compare the number of keys
    let keys1 = Object.keys(obj1);
    let keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) {
        return false;
    }

    // Compare the values for each key
    for (let key of ["id","name"]) {
        if (obj1[key] !== obj2[key]) {
            return false;
        }
    }

    return true;
}



socket.on('disconnected', (id) => {
  delete players[id]
  // console.log(players)
})
function clear_say(){
    chatmsg = ""
}
socket.on('getmsg', (msg) => {
    // const startDate = new Date(dateTime1);
    // const endDate = new Date(dateTime2);

    const messageElement = document.createElement('div');
    messageElement.textContent = msg;
    const MAX_MESSAGES = 8; // Maximum number of messages allowed
    messageContainer.appendChild(messageElement);
    if (messageContainer.childElementCount > MAX_MESSAGES) {
                // Remove the oldest message (first child)
        messageContainer.removeChild(messageContainer.firstChild);
    }
    messageContainer.scrollTop = messageContainer.scrollHeight;
    setTimeout(clear_say, 5000);


})
socket.on('gameState', (gameState) => {
  // console.log('Game state received:', gameState);


gameState.players.forEach(player => {
    // console.log(socket.id == player.id)
    console.log(player)
    if(playerName == player.name){
      playerdata = player
      playerdata.val = 0
      playerdata.name = playerName
      playerdata.msg = chatmsg


      // render()
    }
    // console.log(`Player: ${player.name}, X: ${player.x}, Y: ${player.y}`);
  });

});

// Function to update the game state
// function updateGame(gameState) {
//   // Clear the canvas
//   const canvas = document.getElementById('gameCanvas');
//   const ctx = canvas.getContext('2d');
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
  
//   // Redraw the map portion
//   // ctx.drawImage(
//   //   mapImage, 

//   //   player.x-10, player.y-10 ,
//   //   480,320,
//   //   0, 0, 
//   //   canvas.width, canvas.height
//   // );
//   gameState.players.forEach(player => {
//     if (player.name == playerName){

//       mapImage.onload = () => {
//         ctx.drawImage(
//           mapImage, 
//           player.x-20, player.y-50 ,
//           480,320,
//           0, 0, 
//           canvas.width, canvas.height
//         );
//       };
      // console.log("hf")
//     }

//   });
//   // Print player coor
//   // Draw players as red rectangles
//   gameState.players.forEach(player => {
//     console.log("kj")
//     ctx.fillStyle = 'red';
//     ctx.fillRect(player.x, player.y, 16, 20); // Draw each player as a red rectangle
//     ctx.fillStyle = 'black';
//     ctx.fillText(player.name, player.x, player.y - 5); // Display player name above the rectangle
//   });
// }
