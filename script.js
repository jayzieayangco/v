const canvas = document.getElementById('flowerCanvas');
const ctx = canvas.getContext('2d');
const flowers = [];

// Hand position (where flowers start)
const handPos = { x: 0, y: 0 };

function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.scale(ratio, ratio);
}
window.addEventListener('resize', resize);
resize();

class Flower {
    constructor(targetX, targetY) {
        this.targetX = targetX;
        this.targetY = targetY;
        this.progress = 0;
        
        // Petal Settings
        this.petalLength = 14; 
        this.petalWidth = 7;   
        this.petalCount = 5;   
        
        const colors = ['#94a3b8', '#64748b', '#7dd3fc', '#bae6fd'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
        // Stem starts from Flork's hand
        const startX = handPos.x;
        const startY = handPos.y;

        const currentX = startX + (this.targetX - startX) * this.progress;
        const currentY = startY + (this.targetY - startY) * this.progress;

        // Draw Stem
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(
            startX + (this.targetX - startX) / 2 + 20, 
            startY + (this.targetY - startY) / 2, 
            currentX, 
            currentY
        );
        ctx.strokeStyle = '#cbd5e1'; 
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw Bloom
        if (this.progress > 0.9) {
            const scale = (this.progress - 0.9) * 10;
            ctx.save();
            ctx.translate(this.targetX, this.targetY);
            ctx.scale(scale, scale);

            for (let i = 0; i < this.petalCount; i++) {
                ctx.rotate((Math.PI * 2) / this.petalCount);
                ctx.beginPath();
                ctx.fillStyle = this.color;
                ctx.ellipse(0, -this.petalLength, this.petalWidth, this.petalLength, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.beginPath();
            ctx.arc(0, 0, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.restore();
        }
    }

    update() {
        if (this.progress < 1) {
            this.progress += 0.03;
        }
    }
}

function drawFlork() {
    const centerX = window.innerWidth / 2;
    const bottomY = window.innerHeight;
    
    // Update global hand position for flowers to reference
    handPos.x = centerX + 35;
    handPos.y = bottomY - 60;

    ctx.save();
    ctx.translate(centerX, bottomY);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    // 1. Body
    ctx.beginPath();
    ctx.moveTo(-30, 0);
    ctx.quadraticCurveTo(-40, -110, -10, -140); 
    ctx.quadraticCurveTo(20, -160, 50, -130);   
    ctx.quadraticCurveTo(70, -100, 60, 0);      
    ctx.stroke();

    // 2. Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(5, -135, 2.5, 0, Math.PI * 2); 
    ctx.arc(30, -135, 2.5, 0, Math.PI * 2); 
    ctx.fill();

    // 3. Blushing
    ctx.fillStyle = 'rgba(255, 182, 193, 0.5)';
    ctx.beginPath();
    ctx.arc(-5, -125, 6, 0, Math.PI * 2);
    ctx.arc(40, -125, 6, 0, Math.PI * 2);
    ctx.fill();

    // 4. Arms (Held out to hold flowers)
    ctx.beginPath();
    ctx.moveTo(45, -90); // Left arm
    ctx.quadraticCurveTo(70, -80, handPos.x - centerX, handPos.y - bottomY); 
    ctx.stroke();

    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    drawFlork(); // One Flork at the bottom center

    flowers.forEach(flower => {
        flower.update();
        flower.draw();
    });
    requestAnimationFrame(animate);
}

function handleInput(e) {
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    
    // Flowers only appear if clicked above the Flork
    if (y < window.innerHeight - 100) {
        flowers.push(new Flower(x, y));
    }
}

canvas.addEventListener('mousedown', handleInput);
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleInput(e);
}, { passive: false });

animate();