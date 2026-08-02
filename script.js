// --- SCRIPT INTERACTIVO: LIGHTBOX Y PARTÍCULAS ELÉCTRICAS ---

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('imgExpanded');
    const captionText = document.getElementById('modalCaption');
    const closeModal = document.querySelector('.close-modal');

    // Seleccionar todas las imágenes con zoom
    const zoomableImages = document.querySelectorAll('.zoomable-img');

    zoomableImages.forEach(img => {
        img.addEventListener('click', (e) => {
            // Activar modal de imagen ampliada
            modal.style.display = 'block';
            modalImg.src = img.src;
            captionText.innerHTML = img.alt || "Portafolio Electrónica - Leidy Orellana";

            // Lanzar partículas eléctricas en el punto de clic de la imagen
            const rect = img.getBoundingClientRect();
            const clickX = e.clientX || (rect.left + rect.width / 2);
            const clickY = e.clientY || (rect.top + rect.height / 2);
            createElectricSparks(clickX, clickY);
        });
    });

    // Cerrar modal con la "X"
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Cerrar modal haciendo clic fuera de la imagen
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- EFECTO DE PARTÍCULAS ELÉCTRICAS EN EL CANVAS ---
    const canvas = document.getElementById('electricCanvas');
    const ctx = canvas.getContext('2d');

    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class ElectricSpark {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 1;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.life = 1;
            this.decay = Math.random() * 0.03 + 0.02;
            this.color = Math.random() > 0.5 ? '#38bdf8' : '#60a5fa';
            this.size = Math.random() * 3 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.life -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.life;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#0284c7';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function createElectricSparks(x, y) {
        for (let i = 0; i < 35; i++) {
            particles.push(new ElectricSpark(x, y));
        }
    }

    // Generar chispas eléctricas sutiles al hacer clic en cualquier parte de la página
    window.addEventListener('click', (e) => {
        if (e.target.tagName !== 'IMG' && !e.target.closest('.modal')) {
            createElectricSparks(e.clientX, e.clientY);
        }
    });

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();

            if (particles[i].life <= 0) {
                particles.splice(i, 1);
            }
        }

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
});