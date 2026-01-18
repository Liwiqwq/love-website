function openLetter() {
    document.getElementById("start").style.display = "none";
    document.getElementById("letter").style.display = "block";
}

// ❤️ Herzen
setInterval(() => {
    const heart = document.createElement("span");
    heart.innerText = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = "24px";
    heart.style.animation = "rise 8s linear";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}, 400);