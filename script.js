// --- Elements ---
let play = document.getElementById("play");
let progressBar = document.getElementById("progressBar");
let forward = document.getElementById('forward');
let backward = document.getElementById('backward');
let shuffleBtn = document.getElementById('shuffle'); // Using your HTML ID
let repeatBtn = document.getElementById('repeat');   // Using your HTML ID

let audio = new Audio('Audio/1.mp3');
let currentSong = 1; 

// --- Shuffle & Repeat States ---
let isShuffle = false;
let isRepeat = false;

// --- Helper Functions ---
const makeAllPlay = () => {
    Array.from(document.getElementsByClassName('playMusic')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

const updateUI = () => {
    makeAllPlay();
    const currentIcon = document.getElementById(currentSong.toString());
    if (currentIcon) {
        currentIcon.classList.replace('fa-circle-play', 'fa-circle-pause');
    }
    play.classList.replace('fa-circle-play', 'fa-circle-pause');
    
    // Update bottom bar info
    document.querySelector('.img-title-info').innerText = `Title ${currentSong}`;
};

// --- Shuffle & Repeat Toggles ---
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    // Visual feedback: changes color to green when active
    shuffleBtn.style.color = isShuffle ? "#1db954" : "white";
});

repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    // Visual feedback: changes color to green when active
    repeatBtn.style.color = isRepeat ? "#1db954" : "white";
});

// --- Core Controls ---
play.addEventListener('click', () => {
    if (audio.paused || audio.currentTime <= 0) {
        audio.play();
        play.classList.replace('fa-circle-play', 'fa-circle-pause');
    } else {
        audio.pause();
        play.classList.replace('fa-circle-pause', 'fa-circle-play');
    }
});

const playNextSong = () => {
    if (isRepeat) {
        // If repeat is on, just reset the time and play again
        audio.currentTime = 0;
    } else if (isShuffle) {
        // Pick a random song index between 1 and 18
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * 18) + 1;
        } while (newIndex === currentSong);
        currentSong = newIndex;
    } else {
        // Normal sequential play
        currentSong = (currentSong >= 18) ? 1 : currentSong + 1;
    }
    
    audio.src = `Audio/${currentSong}.mp3`;
    audio.play();
    updateUI();
};

const playPrevSong = () => {
    currentSong = (currentSong <= 1) ? 18 : currentSong - 1;
    audio.src = `Audio/${currentSong}.mp3`;
    audio.play();
    updateUI();
};

forward.addEventListener('click', playNextSong);
backward.addEventListener('click', playPrevSong);

// --- Progress Bar Logic ---
audio.addEventListener('timeupdate', () => {
    if (!isNaN(audio.duration)) {
        let progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        progressBar.style.background = `linear-gradient(to right, #177200ff ${progress}%, #333 ${progress}%)`;
    }
});

progressBar.addEventListener('input', function () {
    audio.currentTime = (this.value * audio.duration) / 100;
});

// --- Song Card Interactions ---
let playMusic = Array.from(document.getElementsByClassName('playMusic'));
playMusic.forEach((element) => {
    element.addEventListener('click', (e) => {
        const clickedIndex = parseInt(e.target.id);

        if (currentSong !== clickedIndex) {
            currentSong = clickedIndex;
            audio.src = `Audio/${currentSong}.mp3`;
            audio.currentTime = 0;
            audio.play();
            updateUI();
        } else {
            // Toggle play/pause for the same song
            if (audio.paused) {
                audio.play();
                e.target.classList.replace('fa-circle-play', 'fa-circle-pause');
                play.classList.replace('fa-circle-play', 'fa-circle-pause');
            } else {
                audio.pause();
                e.target.classList.replace('fa-circle-pause', 'fa-circle-play');
                play.classList.replace('fa-circle-pause', 'fa-circle-play');
            }
        }
    });
});

// --- Automatic Flow ---
audio.addEventListener('ended', playNextSong);