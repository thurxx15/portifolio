// Efeito de Header grudado (Sticky Header)
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 50);
});

// Menu Mobile
const mobileMenu = document.getElementById("mobile-menu");
const navList = document.querySelector(".nav-list");

mobileMenu.addEventListener("click", () => {
    navList.classList.toggle("active");
});

// Fecha o menu mobile quando clica em um link
document.querySelectorAll(".nav-list li a").forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("active");
    });
});

// Efeito de Digitação (Typing Effect)
const typingText = document.querySelector(".typing-text span");
const words =["Full Stack", "Front-end", "Back-end", "de Software"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    // Velocidade de digitação e deleção
    let typeSpeed = isDeleting ? 100 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Tempo de pausa após escrever a palavra
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Tempo antes de começar a digitar a próxima palavra
    }

    setTimeout(typeEffect, typeSpeed);
}

// Inicia o efeito quando o documento carregar
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});

// Animação de Scroll (Revelar elementos ao rolar a página)
const revealElements = document.querySelectorAll('.skill-card, .project-card, .about-text');

// Define estilos iniciais para os elementos que serão revelados
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
});

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Checa no carregamento inicial



const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
const heroSection = document.querySelector('.hero');

let particlesArray =[];
let mouse = {
    x: null,
    y: null,
    radius: 200 // Raio de alcance da teia do mouse
};

// Ajustar tamanho do canvas
function resizeCanvas() {
    canvas.width = heroSection.offsetWidth;
    canvas.height = heroSection.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Capturar a posição do mouse sobre a seção Hero
heroSection.addEventListener('mousemove', function(event) {
    const rect = heroSection.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

// Tirar o efeito quando o mouse sai da tela
heroSection.addEventListener('mouseleave', function() {
    mouse.x = null;
    mouse.y = null;
});

// Classe Partícula
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    // Desenhar a partícula
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = '#9d4edd'; // Roxo neon
        ctx.fill();
    }

    // Atualizar posição da partícula e fazer bater nas bordas
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Iniciar array de partículas
function initParticles() {
    particlesArray =[];
    // Define a quantidade de pontos com base no tamanho da tela (não colocar muito para não travar)
    let numberOfParticles = (canvas.height * canvas.width) / 1000;
    
    // Limite máximo de partículas para telas muito grandes
    if (numberOfParticles > 100) numberOfParticles = 200; 

    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 3) + 1; // tamanho 1 a 3px
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        
        // Velocidade e direção dos pontos
        let directionX = (Math.random() * 0.2);
        let directionY = (Math.random() * 0.2);
        let color = '#9d4edd';

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Conectar as linhas entre as partículas e o mouse
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            
            // Distância entre os próprios pontos
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
            + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            
            if (distance < (canvas.width / 2) * (canvas.height / 2)) {
                opacityValue = 1 - (distance / 15000);
                // Define a cor da linha da teia (rgba para opacidade)
                ctx.strokeStyle = `rgba(157, 78, 221, ${opacityValue})`; 
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
        
        // Distância entre o Ponto e o Mouse
        if (mouse.x != null && mouse.y != null) {
            let dx = particlesArray[a].x - mouse.x;
            let dy = particlesArray[a].y - mouse.y;
            let distanceMouse = Math.sqrt(dx * dx + dy * dy);

            if (distanceMouse < mouse.radius) {
                let mouseOpacity = 1 - (distanceMouse / mouse.radius);
                ctx.strokeStyle = `rgba(157, 78, 221, ${mouseOpacity})`;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

// Loop de Animação
function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

// Inicializar e animar
initParticles();
animateParticles();

// Recarregar os pontos ao redimensionar a janela
window.addEventListener('resize', function() {
    resizeCanvas();
    initParticles();
});