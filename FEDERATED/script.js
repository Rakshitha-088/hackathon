let slider = document.getElementById("slider");
let accuracy = document.getElementById("accuracy");
let risk = document.getElementById("risk");
let bar = document.getElementById("bar");

slider.oninput = function () {
    let value = this.value;

    let acc = Math.round(100 - value * 0.5);
    let riskVal = Math.round(value * 0.5);

    accuracy.innerText = acc;
    risk.innerText = riskVal;

    bar.style.width = acc + "%";
};

// Simulation logs
function startTraining() {
    let log = document.getElementById("log");

    log.innerHTML = "";

    let messages = [
        "Connecting to Hospital A...",
        "Training model at Hospital A...",
        "Connecting to Hospital B...",
        "Training model at Hospital B...",
        "Connecting to Hospital C...",
        "Training model at Hospital C...",
        "Aggregating models securely...",
        "Global model updated successfully ✅"
    ];

    let i = 0;

    let interval = setInterval(() => {
        if (i < messages.length) {
            log.innerHTML += messages[i] + "<br>";
            log.scrollTop = log.scrollHeight;
            i++;
        } else {
            clearInterval(interval);
        }
    }, 1000);
}