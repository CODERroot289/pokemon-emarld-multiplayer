
stopdetector = false

function onFirstInteraction() {
    console.log('First interaction detected!');

    const audioPlayer = document.getElementById('audioPlayer');

    // Function to fetch and play a random MP3 file
    try{

    const playRandomMusic = () => {
        fetch('/random-music')
            .then(response => response.json())
            .then(data => {
                audioPlayer.src = data.file;
                audioPlayer.play();
                audioPlayer.volume = 0.09
            })
            .catch(error => console.error('Error fetching random music:', error));
    };
    playRandomMusic();
    stopdetector = true
    audioPlayer.addEventListener('ended', playRandomMusic); 
    }
    catch {

    stopdetector = false
    }

    // Play random music on page load


    // Fetch and play the next track when the current one ends
}

const interactionEvents = ['click', 'keypress', 'mousemove', 'touchstart'];


function detectFirstInteraction() {

    const handleInteraction = () => {
        onFirstInteraction();

    
        interactionEvents.forEach(event => {
            document.removeEventListener(event, handleInteraction);
        });
    };


    interactionEvents.forEach(event => {
        document.addEventListener(event, handleInteraction, { once: true });
    });
}
stopdetector = false


async function slowInfiniteLoop() {

    while (!stopdetector) {

        detectFirstInteraction();
        await new Promise(resolve => setTimeout(resolve, 1000)); // Delay of 1 second
    }
    console.log('Loop stopped!');
}
slowInfiniteLoop();