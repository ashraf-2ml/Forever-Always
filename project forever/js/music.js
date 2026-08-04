const song = document.getElementById("song");

const playPause = document.getElementById("playPause");

const progress = document.getElementById("progress");

const album = document.getElementById("albumArt");

let playing = false;

playPause.onclick = () => {

    if (!playing) {

        song.play();

        playPause.innerHTML = "❚❚";

        album.classList.add("rotate");

        playing = true;

    } else {

        song.pause();

        playPause.innerHTML = "▶";

        album.classList.remove("rotate");

        playing = false;

    }

};

song.addEventListener("loadedmetadata", () => {

    progress.max = Math.floor(song.duration);

});

song.addEventListener("timeupdate", () => {

    progress.value = Math.floor(song.currentTime);

});

progress.oninput = () => {

    song.currentTime = progress.value;

};

song.onended = () => {

    playPause.innerHTML = "▶";

    album.classList.remove("rotate");

    playing = false;

};