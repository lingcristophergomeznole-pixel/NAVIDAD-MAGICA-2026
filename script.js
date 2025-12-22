/* =====================================================
   🎄 FECHA CONFIGURABLE DESDE HTML
===================================================== */
const fechaMeta = document.getElementById("fecha-navidad");
const targetDate = new Date(fechaMeta.dataset.fecha).getTime();

/* =====================================================
   🔗 ELEMENTOS
===================================================== */
const countdown = document.getElementById("countdown");
const cardSection = document.getElementById("card");

const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("minutes");
const s = document.getElementById("seconds");

const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");
const btnCompartir = document.getElementById("btnCompartir");
const btnDescargar = document.getElementById("btnDescargar");

/* =====================================================
   ⏳ CUENTA REGRESIVA
===================================================== */
const timer = setInterval(() => {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
        clearInterval(timer);
        mostrarCarta();
        return;
    }

    d.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    h.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    m.textContent = Math.floor((diff / (1000 * 60)) % 60);
    s.textContent = Math.floor((diff / 1000) % 60);
}, 1000);

/* =====================================================
   💌 MOSTRAR CARTA + EFECTOS
===================================================== */
function mostrarCarta() {
    countdown.style.display = "none";
    cardSection.classList.remove("hidden");

    startFireworks(8000);
    drawGreetingText();

    musica.play().catch(() => {
        btnMusica.style.display = "block";
    });
}

/* =====================================================
   🎶 MÚSICA MANUAL
===================================================== */
btnMusica?.addEventListener("click", () => {
    musica.play();
    btnMusica.style.display = "none";
});


let reproduciendo = false;

btnMusica.addEventListener("click", () => {
    if (!reproduciendo) {
        musica.play();
        btnMusica.textContent = "⏸ Pausar música";
    } else {
        musica.pause();
        btnMusica.textContent = "🎶 Activar música";
    }
    reproduciendo = !reproduciendo;
});

/* =====================================================
   📲 COMPARTIR
===================================================== */
btnCompartir?.addEventListener("click", () => {
    const texto = `🎄 ¡Feliz Navidad! 🎄
Que esta Navidad llene tu hogar de paz, amor y esperanza ✨
— Ling Cristopher`;

    if (navigator.share) {
        navigator.share({
            title: "Carta Navideña",
            text: texto
        });
    } else {
        alert("📸 Usa el botón Descargar y compártela por WhatsApp");
    }
});

/* =====================================================
   📸 DESCARGAR COMO IMAGEN
===================================================== */
btnDescargar?.addEventListener("click", () => {
    const carta = document.querySelector(".card");

    html2canvas(carta, {
        scale: 2,           // mejor calidad
        backgroundColor: "#fffdf7"
    }).then(canvas => {
        const link = document.createElement("a");
        link.download = "Carta_Navidad_Ling_Cristopher.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
});

/* =====================================================
   🎆 FUEGOS ARTIFICIALES (ESTRELLAS)
===================================================== */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let fireworksActive = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.4;
        this.speed = 6;
        this.exploded = false;
        this.color = `hsl(${Math.random() * 360},100%,65%)`;
    }

    update() {
        this.y -= this.speed;
        if (this.y <= this.targetY && !this.exploded) {
            this.exploded = true;
            explodeStar(this.x, this.y, this.color);
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 3, 3);
    }
}

class Particle {
    constructor(x, y, angle, color) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = Math.random() * 3 + 2;
        this.life = 70;
        this.color = color;
    }

    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life--;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

/* ✨ EXPLOSIÓN EN FORMA DE ESTRELLA */
function explodeStar(x, y, color) {
    const points = 5;
    for (let i = 0; i < points * 2; i++) {
        const angle = (Math.PI / points) * i;
        particles.push(new Particle(x, y, angle, color));
    }
}

/* 🎆 ANIMACIÓN */
function animateFireworks() {
    if (!fireworksActive) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) {
        fireworks.push(new Firework());
    }

    fireworks = fireworks.filter(f => !f.exploded);
    fireworks.forEach(f => {
        f.update();
        f.draw();
    });

    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateFireworks);
}

function startFireworks(duration = 6000) {
    fireworksActive = true;
    animateFireworks();

    setTimeout(() => {
        fireworksActive = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, duration);
}

/* =====================================================
   🎄 TEXTO EN EL CIELO
===================================================== */
function drawGreetingText() {
    ctx.font = "bold 48px Poppins";
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ctx.textAlign = "center";
    ctx.fillText("¡Feliz Navidad!", canvas.width / 2, canvas.height * 0.25);
}