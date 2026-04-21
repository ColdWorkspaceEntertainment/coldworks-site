const startMenu = document.getElementById("startMenu");

function toggleStart() {
    startMenu.style.display =
        startMenu.style.display === "block" ? "none" : "block";
}

function openNotepad() {
    document.getElementById("notepad").style.display = "block";
}

function openYouTube() {
    window.open("https://www.youtube.com/@coldworksofficial/releases", "_blank");
}

function openLink(url) {
    window.open(url, "_blank");
    startMenu.style.display = "none";
}

function closeWindow(id) {
    document.getElementById(id).style.display = "none";
}

// CLOCK
function updateClock() {
    const now = new Date();
    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");

    document.getElementById("clock").innerText = h + ":" + m;
}

setInterval(updateClock, 1000);
updateClock();