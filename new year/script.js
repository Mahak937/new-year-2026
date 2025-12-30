/* Countdown */
const newYear = new Date("January 1, 2026 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = newYear - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("countdown").innerHTML =
        `${days}d ${hours}h ${minutes}m ${seconds}s left`;
}, 1000);

/* Typing animation */
const text =
"May 2026 bring you happiness, peace and success ✨\nYou mean a lot to me ❤️";
let i = 0;

function typingEffect(){
    if(i < text.length){
        document.getElementById("typing-text").innerHTML +=
            text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
        i++;
        setTimeout(typingEffect, 55);
    }
}
typingEffect();

/* Fireworks animation */
setInterval(() => {
    const fw = document.createElement("div");
    fw.className = "firework";
    fw.style.left = Math.random() * 100 + "vw";
    fw.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(fw);

    setTimeout(() => fw.remove(), 1500);
}, 280);
