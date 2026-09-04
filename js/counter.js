const startDate = new Date("2024-12-12T00:00:00");

function updateLoveStats() {

    const now = new Date();

    const diff = now - startDate;

    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(diff / (1000 * 60));
    const totalHours = Math.floor(diff / (1000 * 60 * 60));
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    const months =
        (now.getFullYear() - startDate.getFullYear()) * 12 +
        (now.getMonth() - startDate.getMonth());

    const heartbeats = totalMinutes * 72;

    document.getElementById("days").textContent =
        totalDays.toLocaleString();

    document.getElementById("months").textContent =
        months;

    document.getElementById("hours").textContent =
        totalHours.toLocaleString();

    document.getElementById("minutes").textContent =
        totalMinutes.toLocaleString();

    document.getElementById("seconds").textContent =
        totalSeconds.toLocaleString();

    document.getElementById("nights").textContent =
        totalDays.toLocaleString();

    document.getElementById("sunrises").textContent =
        totalDays.toLocaleString();

    document.getElementById("heartbeats").textContent =
        heartbeats.toLocaleString();

}

updateLoveStats();

setInterval(updateLoveStats,1000);