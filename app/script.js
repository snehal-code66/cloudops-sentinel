
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString();

    document.getElementById("liveTime").innerText = time;
    document.getElementById("liveDate").innerText = date;
}

updateClock();
setInterval(updateClock, 1000);
