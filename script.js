const clock = document.getElementById("clock");
const dateDiv = document.getElementById("date");

function updateTime() {
    const now = new Date();

    // Time
    const timeString = now.toLocaleTimeString();
    clock.innerHTML = timeString;

    // Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);
    dateDiv.innerHTML = dateString;
}

// Update every second
setInterval(updateTime, 1000);

// Initialize immediately
updateTime();

