let step = 0;

function openGift() {
    step++;

    let message = document.getElementById("message");

    message.style.animation = "none";
    message.offsetHeight;
    message.style.animation = "appear 0.8s ease";

    if (step === 1) {
        message.innerHTML =
            "<h2>A Little Appreciation!</h2>" +
            "<p>Wishing you a year filled with new opportunities, great achievements and memorable moments.</p>";

        document.getElementById("mainButton").innerHTML =
            "See Your Award";
    }

    else if (step === 2) {
        message.innerHTML =
            "<h2>🏆 The Good Vibes Award 🏆</h2>" +
            "<p>For being part of our class and making it a little more special!</p>";

        document.getElementById("mainButton").innerHTML =
            "One Last Surprise";
    }

    else if (step === 3) {
        message.innerHTML =
            "<h2>🎄 Merry Christmas, Amogh!</h2>" +
            "<p>Hope you have a wonderful holiday and an amazing year ahead!</p>";

        document.getElementById("mainButton").style.display =
            "none";
    }
}
