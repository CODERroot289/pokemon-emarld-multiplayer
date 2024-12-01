

function onFirstInteraction() {
    console.log('First interaction detected!');
    
    fetch('/random-music')
        .then(response => response.json())
        .then(data => {
            const audioPlayer = document.getElementById('audioPlayer');
            audioPlayer.src = data.file;
            audioPlayer.play();
        })
        .catch(error => {
            console.error('Error fetching random music:', error);
        });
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
