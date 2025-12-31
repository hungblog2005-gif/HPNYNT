window.onload = function() {
    const gift = document.getElementById('gift');
    const cardContainer = document.getElementById('card-container');
    const canvas = document.getElementById('fireworks-canvas');
    const container = document.getElementById('container');
    
    // Thiết lập canvas
    function setupCanvas() {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
        
        return ctx;
    }
    
    const ctx = setupCanvas();
    
    // Lớp hiệu ứng pháo hoa
    class Firework {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.particles = [];
            this.createParticles();
        }
        
        createParticles() {
            const colors = ['#ffb6c1', '#d4f0ff', '#ffd1dc', '#c9e9ff', '#ff9eb5'];
            for (let i = 0; i < 50; i++) {
                this.particles.push({
                    x: this.x,
                    y: this.y,
                    vx: (Math.random() - 0.5) * 10,
                    vy: (Math.random() - 0.5) * 10,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    life: 100,
                    size: Math.random() * 3 + 1
                });
            }
        }
        
        update() {
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.1; // trọng lực
                p.life--;
            });
            
            this.particles = this.particles.filter(p => p.life > 0);
            return this.particles.length > 0;
        }
        
        draw(ctx) {
            this.particles.forEach(p => {
                ctx.globalAlpha = p.life / 100;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.globalAlpha = 1;
        }
    }
    
    let fireworks = [];
    let animationId;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        fireworks = fireworks.filter(fw => fw.update());
        fireworks.forEach(fw => fw.draw(ctx));
        
        if (fireworks.length > 0) {
            animationId = requestAnimationFrame(animate);
        }
    }
    
    // Tạo mascot bay
    function createMascot() {
        const emojis = ['🧸', '🎆', '💖', '✨', '🌸'];
        const giftRect = gift.getBoundingClientRect();
        const centerX = giftRect.left + giftRect.width / 2;
        const centerY = giftRect.top + giftRect.height / 2;
        
        for (let i = 0; i < 15; i++) {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.left = centerX + 'px';
            emoji.style.top = centerY + 'px';
            emoji.style.fontSize = '24px';
            emoji.style.zIndex = '5';
            emoji.style.pointerEvents = 'none';
            emoji.style.transform = 'scale(0)';
            emoji.style.transition = 'all 2s ease-out';
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                const angle = (i / 15) * Math.PI * 2;
                const distance = 150 + Math.random() * 100;
                emoji.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1)`;
                emoji.style.opacity = '0';
                
                setTimeout(() => {
                    emoji.remove();
                }, 2000);
            }, 50);
        }
    }
    
    // Xử lý mở quà
    gift.addEventListener('click', function() {
        // Hiệu ứng mở nắp
        const lid = document.querySelector('.lid');
        lid.style.transformOrigin = 'bottom LEFT';
        lid.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        lid.style.transform = 'rotate(-120deg)';
        
        // Tạo mascot
        createMascot();
        
        // Dừng hiệu ứng rung
        gift.style.animation = 'none';
        
        // Ẩn quà sau 1 giây
        setTimeout(() => {
            gift.style.opacity = '0';
            gift.style.pointerEvents = 'none';
            
            // Hiển thị thiệp
            setTimeout(() => {
                cardContainer.classList.remove('hidden');
                cardContainer.style.animation = 'bounce 0.6s ease-out';
                
                // Tạo pháo hoa
                fireworks.push(new Firework(
                    canvas.width / 2,
                    canvas.height / 2
                ));
                
                // Bắt đầu animation pháo hoa
                if (!animationId) {
                    animate();
                }
                
                // Dừng pháo hoa sau 5 giây
                setTimeout(() => {
                    // Không dừng hoàn toàn mà để dần hết
                }, 5000);
            }, 500);
        }, 800);
    });
};