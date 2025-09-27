// --- Ambil playlist dari localStorage (kalau ada)
let playlist = JSON.parse(localStorage.getItem("playlist")) || [];

// --- Ambil elemen dari DOM
const audio = document.getElementById("audio");
const audioUpload = document.getElementById("audio-upload");
const playList = document.getElementById("playList"); // <ul>
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const playPauseButton = document.getElementById("play-pause");
const progressBar = document.getElementById("progressBar");
const currentTrack = document.getElementById("currentTrack");

// --- Fungsi untuk membuat daftar audio di UI
function createPlaylist() {
  playList.innerHTML = ''; // Kosongkan dulu <ul>

  playlist.forEach((track, index) => {
    const listItem = document.createElement("li");
    listItem.textContent = track.title;
    listItem.dataset.src = track.src;

    // --- tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // biar nggak auto play saat klik
      playlist.splice(index, 1);  // hapus dari array
      savePlaylist();             // update localStorage
      createPlaylist();           // refresh UI
    });

    listItem.appendChild(deleteBtn);

    // --- klik list untuk play
    listItem.addEventListener("click", () => {
      audio.src = track.src;
      audio.play();
      updatePlayPauseIcon();

      document.querySelectorAll('#playList li').forEach(item => item.classList.remove('active'));
      listItem.classList.add('active');
      currentTrack.textContent = track.title;
    });

    playList.appendChild(listItem);
  });
}


// --- Fungsi update icon Play/Pause
function updatePlayPauseIcon() {
  if (audio.paused) {
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  } else {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  }
}

// --- Fungsi simpan playlist ke localStorage
function savePlaylist() {
  localStorage.setItem("playlist", JSON.stringify(playlist));
}

// --- Inisialisasi pertama
createPlaylist();

// --- Event listener upload audio
audioUpload.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);

  files.forEach(file => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const track = {
        title: file.name,
        src: e.target.result // hasil base64
      };

      playlist.push(track); // FIX: harus push ke playlist (array), bukan playList (DOM)
      createPlaylist();     // perbarui UI
      savePlaylist();       // simpan ke storage
    };

    reader.readAsDataURL(file);
  });
});

// --- Event listener tombol Play/Pause
playPauseButton.addEventListener("click", () => {
  if (audio.src) { // pastikan ada audio
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
    updatePlayPauseIcon();
  }
});

// --- Update progress bar
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
  }
});

// --- Klik progress bar untuk skip
progressBar.parentElement.addEventListener("click", (e) => {
  const rect = progressBar.parentElement.getBoundingClientRect();
  const offsetX = e.clientX - rect.left;
  const width = rect.width;
  const duration = audio.duration;

  audio.currentTime = (offsetX / width) * duration;
});
