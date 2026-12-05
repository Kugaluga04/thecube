var x = document.getElementById("bg_music");

function enableAutoPlay() {
    x.volume = 0.1;
    x.autoplay = true;
    x.load();
}

function enableMute() {
    x.muted = true;
}

function disableMute() {
    x.muted = false;
}