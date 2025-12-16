



function format(num) {
    return num < 10 ? "0"+num : num ;
}

function updateClock() {
    
    const date = new Date();

    const hours = format(date.getHours())
    const minutes = format(date.getMinutes())
    const seconds = format(date.getSeconds())
    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

        const dayName = days[date.getDay()];

    document.getElementsByClassName("day")[0].textContent = dayName;
    document.getElementById("clock").textContent=`${hours}:${minutes}:${seconds}`
    
}
updateClock();
setInterval(updateClock, 1000);