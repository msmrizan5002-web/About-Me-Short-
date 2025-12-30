// ================================
// Dark / Light Mode Toggle
// ================================
const modeSwitch = document.getElementById('modeSwitch');
modeSwitch.addEventListener('change', () => {
    document.body.classList.toggle('dark');
});

// ================================
// Galaxy Animation (Stars + Fireballs)
// ================================
const canvas = document.getElementById('galaxy');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function random(min, max) { return Math.random() * (max - min) + min; }

// Stars
const stars = [];
for (let i = 0; i < 300; i++) {
    stars.push({
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        radius: random(0.5, 1.5),
        alpha: random(0.1, 1),
        speed: random(0.05, 0.5)
    });
}

// Fireballs
const fireballs = [];
for (let i = 0; i < 15; i++) {
    fireballs.push({
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        radius: random(2, 6),
        speedX: random(-2, 2),
        speedY: random(1, 3),
        color: 'orange'
    });
}

function animateGalaxy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = random(0, canvas.width);
        }
    });

    // Draw fireballs
    fireballs.forEach(fire => {
        ctx.beginPath();
        ctx.arc(fire.x, fire.y, fire.radius, 0, Math.PI * 2);
        ctx.fillStyle = fire.color;
        ctx.fill();

        fire.x += fire.speedX;
        fire.y += fire.speedY;

        if (fire.y > canvas.height || fire.x < 0 || fire.x > canvas.width) {
            fire.x = random(0, canvas.width);
            fire.y = 0;
            fire.speedX = random(-2, 2);
            fire.speedY = random(1, 3);
        }
    });

    requestAnimationFrame(animateGalaxy);
}

animateGalaxy();
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ================================
// AOS Initialization
// ================================
AOS.init({
    duration: 1200,
    once: true
});

// ================================
// Swiper.js Initialization
// ================================
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

// ================================
// Animated Counters
// ================================
const counters = document.querySelectorAll('.counter h3');
counters.forEach(counter => {
    counter.innerText = '0';
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const c = +counter.innerText;
        const increment = target / 250;
        if (c < target) {
            counter.innerText = `${Math.ceil(c + increment)}`;
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    }
    updateCounter();
});

// ================================
// Skill Bars Animation on Scroll
// ================================
const skillSpans = document.querySelectorAll('.bar span');
function animateSkills() {
    skillSpans.forEach(span => {
        const section = span.closest('.skills');
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY + window.innerHeight > sectionTop + 100) {
            span.style.width = span.style.getPropertyValue('--width');
        }
    });
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// ================================
// Godzilla vs Kong in Space
// ================================
const battleCanvas = document.getElementById('battle');
const bctx = battleCanvas.getContext('2d');
battleCanvas.width = window.innerWidth;
battleCanvas.height = window.innerHeight;

// Load images
const godzilla = new Image();
godzilla.src = 'godzilla.png';
const kong = new Image();
kong.src = 'kong.png';

// Stars background for battle (optional)
const battleStars = [];
for(let i=0;i<100;i++){
    battleStars.push({
        x: Math.random()*battleCanvas.width,
        y: Math.random()*battleCanvas.height,
        radius: Math.random()*1.5,
        speed: Math.random()*0.3 + 0.1
    });
}

// Fireballs
const fightFireballs = [];

// Positions
let godzillaX = 100, godzillaY = battleCanvas.height/2;
let kongX = battleCanvas.width - 300, kongY = battleCanvas.height/2;

function animateBattle() {
    bctx.clearRect(0,0,battleCanvas.width,battleCanvas.height);

    // Draw battle stars
    battleStars.forEach(star=>{
        bctx.beginPath();
        bctx.arc(star.x, star.y, star.radius, 0, Math.PI*2);
        bctx.fillStyle = 'white';
        bctx.fill();
        star.y += star.speed;
        if(star.y > battleCanvas.height) star.y = 0;
    });

    // Draw Godzilla & Kong
    bctx.drawImage(godzilla, godzillaX, godzillaY, 200, 200);
    bctx.drawImage(kong, kongX, kongY, 180, 180);

    // Move them slightly
    godzillaY += Math.sin(Date.now()/500)*1.5;
    kongY += Math.sin(Date.now()/550)*1.5;

    // Fireballs
    if(Math.random() < 0.02){
        fightFireballs.push({x:godzillaX+200, y:godzillaY+100, radius:8, speed:5});
        fightFireballs.push({x:kongX, y:kongY+90, radius:8, speed:-5});
    }

    fightFireballs.forEach((f,i)=>{
        bctx.beginPath();
        bctx.arc(f.x,f.y,f.radius,0,Math.PI*2);
        bctx.fillStyle='orange';
        bctx.fill();
        f.x += f.speed;
        if(f.x<0 || f.x>battleCanvas.width) fightFireballs.splice(i,1);
    });

    requestAnimationFrame(animateBattle);
}

animateBattle();


