function showMessage() {
    const msg = document.getElementById("secret");
    msg.style.display = "block";
    msg.style.animation = "fadeIn 0.8s ease";

    // Start infinite hearts
    startHeartRain();
}

function startHeartRain() {
    const container = document.getElementById("hearts-container");

    // Continually generate hearts
    setInterval(() => {
        for (let i = 0; i < 5; i++) {   // number of hearts at once
            createHeart(container);
        }
    }, 300); // frequency
}

function createHeart(container) {
    const heart = document.createElement("div");
    heart.classList.add("heart-float");
    heart.innerHTML = "❤️";

    // Random horizontal position
    heart.style.left = Math.random() * 100 + "vw";

    // Random size
    heart.style.fontSize = (16 + Math.random() * 20) + "px";

    // Random animation duration
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 8000);
}
