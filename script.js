const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

ctx.font = "18px Arial";
ctx.fillStyle = "#ff0055";

let offset = 0;
let time = 0;

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < canvas.height; y += 24) {

        let start = (offset + y * 0.4) % 180;

        for (let x = -200; x < canvas.width + 200; x += 180) {

            let wave = Math.sin((x * 0.02) + time + (y * 0.03)) * 20;

            ctx.fillText(
                "I Love You ❤️",
                x + start,
                y + wave
            );
        }
    }

    offset += 1;
    time += 0.05;

    requestAnimationFrame(animate);
}

animate();