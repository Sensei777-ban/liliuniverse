const canvas = document.getElementById('galaxyCanvas');
const ctx = canvas.getContext('2d');
let w, h, ringStars = [], planetStars = [], hearts = [], backgroundStars = [], ringTexts = [];
const numRingStars = 5000, numPlanetStars = 1000, numBackStars = 800;
let cameraAngleX = 0.5, cameraAngleY = 0, zoom = 1, targetZoom = 1, isDragging = false, lastMouseX, lastMouseY;

// --- MOTOR DE AUDIO LOCAL ---
const audioEspacio = document.getElementById('audioEspacio');
const audioPlaneta = document.getElementById('audioPlaneta');
let musicStarted = false;

function gestionarMusica() {
    if (!musicStarted) return;
    try {
        if (zoom < 7) {
            if (audioEspacio.paused) audioEspacio.play().catch(() => {});
            audioPlaneta.pause();
        } else {
            audioEspacio.pause();
            if (audioPlaneta.paused) audioPlaneta.play().catch(() => {});
        }
    } catch(e) { console.error("Error en audio:", e); }
}

function init() {
    // AJUSTE DE CALIDAD PARA MÓVILES (HD)
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    ringStars = []; planetStars = []; hearts = []; backgroundStars = []; ringTexts = [];
    for (let i = 0; i < numBackStars; i++) backgroundStars.push({ x: Math.random() * w, y: Math.random() * h, s: Math.random() * 1.1, o: Math.random() });
    for (let i = 0; i < numRingStars; i++) {
        let rho = Math.random() * 200 + 100;
        ringStars.push({ rho, theta: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * 12, speed: 0.003 + Math.random() * 0.005, color: Math.random() > 0.5 ? '#00e5ff' : '#ff007f' });
    }
    listaPalabras.forEach((txt) => {
        let rho = Math.random() * 180 + 110;
        ringTexts.push({ texto: txt, rho, theta: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * 15, speed: 0.003 + Math.random() * 0.004, color: Math.random() > 0.5 ? '#00e5ff' : '#ff007f' });
    });
    for (let i = 0; i < numPlanetStars; i++) planetStars.push({ x: (Math.random() - 0.5) * 350, y: (Math.random() - 0.5) * 350, z: (Math.random() - 0.5) * 350, vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3, vz: (Math.random() - 0.5) * 3, color: i % 2 === 0 ? "#ff9a9e" : "#a1c4fd" });
}

function project(x, y, z) {
    let cX = Math.cos(cameraAngleX), sX = Math.sin(cameraAngleX), cY = Math.cos(cameraAngleY), sY = Math.sin(cameraAngleY);
    let ry = y * cX - z * sX, rz = y * sX + z * cX, rx = x * cY + rz * sY, rzFinal = -x * sY + rz * cY;
    let p = (600 * zoom) / (600 + rzFinal);
    return { x: rx * p + w / 2, y: ry * p + h / 2, s: p, z: rzFinal };
}

function drawAtmospherePlanet(p) {
    let radius = 50 * p.s; ctx.save(); ctx.shadowBlur = 25 * p.s; ctx.shadowColor = "#00e5ff";
    let grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
    grad.addColorStop(0, '#000'); grad.addColorStop(0.8, '#0a0015'); grad.addColorStop(1, '#1a0033');
    ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = '#b2ebf2'; ctx.lineWidth = 1.2 * p.s; ctx.stroke(); ctx.restore();
}

function drawFlower(ctx, x, y, size, color) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) { ctx.rotate((Math.PI * 2) / 5); ctx.beginPath(); ctx.ellipse(2.5 * size, 0, 2 * size, 0.8 * size, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 0, 1 * size, 0, Math.PI * 2); ctx.fillStyle = "yellow"; ctx.fill(); ctx.restore();
}

function draw() {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    zoom += (targetZoom - zoom) * 0.1;
    let planetP = project(0, 0, 0);
    gestionarMusica();

    if (zoom < 7) {
        backgroundStars.forEach(s => { ctx.fillStyle = `rgba(255, 255, 255, ${s.o})`; ctx.fillRect(s.x, s.y, s.s, s.s); });
        let allElements = [];
        ringStars.forEach(s => { s.theta += s.speed; let p = project(s.rho * Math.cos(s.theta), s.y, s.rho * Math.sin(s.theta)); allElements.push({ ...p, color: s.color, type: 'ring' }); });
        ringTexts.forEach(t => { t.theta += t.speed; let p = project(t.rho * Math.cos(t.theta), t.y, t.rho * Math.sin(t.theta)); allElements.push({ ...p, color: t.color, type: 'text', val: t.texto }); });
        allElements.sort((a, b) => b.z - a.z);
        let planetDrawn = false;
        allElements.forEach(el => {
            if (!planetDrawn && el.z < planetP.z) { drawAtmospherePlanet(planetP); planetDrawn = true; }
            if (el.type === 'text') { ctx.save(); ctx.fillStyle = el.color; ctx.font = `${Math.max(3, 3 * el.s)}px Arial`; ctx.textAlign = "center"; ctx.fillText(el.val, el.x, el.y); ctx.restore(); }
            else if (el.type === 'ring') { ctx.fillStyle = el.color; ctx.fillRect(el.x, el.y, el.s * 0.5, el.s * 0.5); }
        });
        if (!planetDrawn) drawAtmospherePlanet(planetP);
    } else {
        planetStars.forEach((s, i) => {
            s.x += s.vx; s.y += s.vy; s.z += s.vz;
            if (Math.abs(s.x) > 200) s.vx *= -1; if (Math.abs(s.y) > 200) s.vy *= -1; if (Math.abs(s.z) > 200) s.vz *= -1;
            let pos = project(s.x, s.y, s.z);
            drawFlower(ctx, pos.x, pos.y, 0.45, s.color);
            if (i % 2 === 0) {
                for (let j = i + 1; j < planetStars.length; j += 8) {
                    let s2 = planetStars[j];
                    if ((s.x-s2.x)**2 + (s.y-s2.y)**2 + (s.z-s2.z)**2 < 100) hearts.push({ x: pos.x, y: pos.y, life: 1, s: pos.s });
                }
            }
        });
    }
    dibujarInterfaz(ctx, w / 2, h / 2, zoom, musicStarted);
    dibujarEscenaEspecial(ctx, w, h);

    hearts = hearts.filter(h => h.life > 0);
    hearts.forEach(h => {
        let size = 2 * h.s; ctx.save(); ctx.globalAlpha = h.life; ctx.fillStyle = "#ff0066";
        ctx.beginPath(); ctx.moveTo(h.x, h.y);
        ctx.bezierCurveTo(h.x, h.y - size, h.x - size*1.5, h.y - size, h.x - size*1.5, h.y);
        ctx.bezierCurveTo(h.x - size*1.5, h.y + size, h.x, h.y + size*1.5, h.x, h.y + size*1.5);
        ctx.bezierCurveTo(h.x, h.y + size*1.5, h.x + size*1.5, h.y + size, h.x + size*1.5, h.y);
        ctx.bezierCurveTo(h.x + size*1.5, h.y - size, h.x, h.y - size, h.x, h.y);
        ctx.fill(); ctx.restore(); h.life -= 0.03;
    });
    requestAnimationFrame(draw);
}

// LÓGICA DE CLIC / TOQUE UNIFICADA
function procesarClic(clientX, clientY) {
    // Área botón música
    if (clientX > 20 && clientX < 200 && clientY > 75 && clientY < 117) {
        musicStarted = !musicStarted;
        if (!musicStarted) { audioEspacio.pause(); audioPlaneta.pause(); }
        return;
    }
    
    if (zoom > 7) {
        if (escenaActiva) {
            if (clientX > w/2 - 60 && clientX < w/2 + 60 && clientY > h - 110) escenaActiva = null;
            return;
        }
        // Botón volver al espacio
        if (clientX > 20 && clientX < 200 && clientY > 20 && clientY < 62) { targetZoom = 1; return; }
        
        botonesUI.forEach(btn => {
            let posX = w/2 - 140, posY = h/2 + btn.y;
            let curX = posX + 5 + (225 * btn.progreso);
            if (Math.hypot(clientX - (curX+22), clientY - (posY+25)) < 25) botonSeleccionado = btn;
        });
    } else {
        // Al tocar cerca del centro nos acercamos al planeta
        if (Math.hypot(clientX - w/2, clientY - h/2) < 100) targetZoom = 12;
    }
}

window.addEventListener('mousedown', e => { procesarClic(e.clientX, e.clientY); isDragging = true; lastMouseX = e.clientX; lastMouseY = e.clientY; });
window.addEventListener('touchstart', e => { let t = e.touches[0]; procesarClic(t.clientX, t.clientY); isDragging = true; lastMouseX = t.clientX; lastMouseY = t.clientY; });

window.addEventListener('mousemove', e => {
    if (zoom > 7 && botonSeleccionado) manejarSwipe(e.clientX, w / 2);
    else if (isDragging) { cameraAngleY += (e.clientX - lastMouseX) * 0.005; cameraAngleX += (e.clientY - lastMouseY) * 0.005; }
    lastMouseX = e.clientX; lastMouseY = e.clientY;
});
window.addEventListener('touchmove', e => {
    let t = e.touches[0];
    if (zoom > 7 && botonSeleccionado) manejarSwipe(t.clientX, w / 2);
    else if (isDragging) { cameraAngleY += (t.clientX - lastMouseX) * 0.008; cameraAngleX += (t.clientY - lastMouseY) * 0.008; }
    lastMouseX = t.clientX; lastMouseY = t.clientY;
});

window.addEventListener('mouseup', () => { isDragging = false; botonSeleccionado = null; });
window.addEventListener('touchend', () => { isDragging = false; botonSeleccionado = null; });
window.addEventListener('wheel', e => { targetZoom -= e.deltaY * 0.003; targetZoom = Math.max(0.5, Math.min(targetZoom, 20)); });
window.addEventListener('resize', init);
init(); draw();