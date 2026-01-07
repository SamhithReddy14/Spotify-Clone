document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playPauseBtn");
  const stopBtn = document.getElementById("stopBtn");
  const forwardBtn = document.getElementById("forwardBtn");
  const backwardBtn = document.getElementById("backwardBtn");
  const repeatBtn = document.getElementById("repeatBtn");
  const progressBar = document.getElementById("progressBar");
  const currentCover = document.getElementById("currentCover");
  const currentSong = document.getElementById("currentSong");
  const equalizer = document.getElementById("equalizer");
  const albums = document.querySelectorAll(".album-card");
  let currentIndex = -1;
  let isPlaying = false;
  let isRepeating = false;

  // Album click
  albums.forEach((album, index) => {
    album.addEventListener("click", () => {
      const songSrc = album.getAttribute("data-song");
      const title = album.getAttribute("data-title");
      const cover = album.getAttribute("data-cover");

      if (currentIndex !== index) {
        audio.src = songSrc;
        currentSong.textContent = title;
        currentCover.src = cover;
        currentIndex = index;
        playAudio();
      } else {
        togglePlayPause();
      }
    });
  });

  playBtn.addEventListener("click", togglePlayPause);
  function togglePlayPause() {
    if (!audio.src) return;
    isPlaying ? pauseAudio() : playAudio();
  }

  function playAudio() {
    audio.play();
    isPlaying = true;
    playBtn.classList.replace("fa-play-circle", "fa-pause-circle");
    playBtn.classList.add("active");
    equalizer.classList.add("playing");
  }

  function pauseAudio() {
    audio.pause();
    isPlaying = false;
    playBtn.classList.replace("fa-pause-circle", "fa-play-circle");
    playBtn.classList.remove("active");
    equalizer.classList.remove("playing");
  }

  stopBtn.addEventListener("click", () => {
    if (!audio.src) return;
    audio.pause();
    audio.currentTime = 0;
    isPlaying = false;
    playBtn.classList.replace("fa-pause-circle", "fa-play-circle");
    playBtn.classList.remove("active");
    equalizer.classList.remove("playing");
  });

  audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress || 0;
  });

  progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  });

  forwardBtn.addEventListener("click", () => {
    if (audio.src) audio.currentTime = Math.min(audio.currentTime + 10, audio.duration);
  });

  backwardBtn.addEventListener("click", () => {
    if (audio.src) audio.currentTime = Math.max(audio.currentTime - 10, 0);
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentIndex < albums.length - 1) albums[currentIndex + 1].click();
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentIndex > 0) albums[currentIndex - 1].click();
  });

  repeatBtn.addEventListener("click", () => {
    isRepeating = !isRepeating;
    audio.loop = isRepeating;
    repeatBtn.classList.toggle("active");
  });

  audio.addEventListener("ended", () => {
    if (!isRepeating && currentIndex < albums.length - 1) {
      albums[currentIndex + 1].click();
    } else if (!isRepeating && currentIndex === albums.length - 1) {
      stopBtn.click();
    }
  });
});
