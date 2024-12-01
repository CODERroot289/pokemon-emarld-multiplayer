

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
            })
            .catch(error => console.error('Error fetching random music:', error));
    };
    }
    catch detectFirstInteraction()

    // Play random music on page load

    playRandomMusic();

    // Fetch and play the next track when the current one ends
    audioPlayer.addEventListener('ended', playRandomMusic);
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

detectFirstInteraction();
