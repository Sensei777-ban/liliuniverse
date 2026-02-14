const botonesUI = [
    { id: 1, texto: "¿ME AMAS? :3", emoji: "🥰", y: -100, progreso: 0, activado: false, color1: "#ff9a9e", color2: "#fecfef" },
    { id: 2, texto: "¿NO ME AMAS? :(", emoji: "🥺", y: -40, progreso: 0, activado: false, color1: "#a1c4fd", color2: "#c2e9fb" },
    { id: 3, texto: "FELIZ SAN VALENTÍN CARIÑO", emoji: "💝", y: 20, progreso: 0, activado: false, color1: "#f6d365", color2: "#fda085" },
    { id: 4, texto: "¿GO UNA DOCENA DE BBS?", emoji: "👶", y: 80, progreso: 0, activado: false, color1: "#84fab0", color2: "#8fd3f4" }
];

function dibujarInterfaz(ctx, centroX, centroY, zoomActual, musicState) {
    if (typeof escenaActiva !== 'undefined' && escenaActiva) return;

    // BOTÓN MÚSICA (Fijo arriba izquierda)
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0); 
    const dpr = window.devicePixelRatio || 1;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = musicState ? "rgba(255, 154, 158, 0.4)" : "rgba(0, 229, 255, 0.2)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.roundRect(20, 75, 180, 42, 12);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "white";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(musicState ? "🔊 MÚSICA: ON" : "🔇 ACTIVAR MÚSICA", 110, 101);

    if (zoomActual >= 7) {
        // Botón Volver
        ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
        ctx.beginPath();
        ctx.roundRect(20, 20, 180, 42, 12);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "white";
        ctx.fillText("Volver al Espacio 🚀", 110, 45);
        ctx.restore();

        // 4 BOTONES CENTRALES
        botonesUI.forEach(btn => {
            const posX = centroX - 140, posY = centroY + btn.y;
            let grd = ctx.createLinearGradient(posX, posY, posX + 280, posY);
            grd.addColorStop(0, btn.color1); grd.addColorStop(1, btn.color2);
            ctx.fillStyle = grd;
            ctx.beginPath(); ctx.roundRect(posX, posY, 280, 50, 25); ctx.fill();
            ctx.fillStyle = "#333"; ctx.font = "bold 11px Arial"; ctx.textAlign = "left";
            ctx.fillText(btn.texto, posX + 65, posY + 31);
            const curX = posX + 5 + (225 * btn.progreso);
            ctx.fillStyle = "white"; ctx.beginPath(); ctx.arc(curX + 22, posY + 25, 22, 0, Math.PI * 2); ctx.fill();
            ctx.font = "22px Arial"; ctx.textAlign = "center"; ctx.fillText(btn.emoji, curX + 22, posY + 33);
        });
    } else {
        ctx.restore();
    }
}

function manejarSwipe(mx, centroX) {
    if (!botonSeleccionado) return;
    const posX = centroX - 140;
    let p = (mx - (posX + 25)) / 210;
    botonSeleccionado.progreso = Math.max(0, Math.min(1, p));
    if (botonSeleccionado.progreso > 0.92 && !botonSeleccionado.activado) {
        botonSeleccionado.activado = true;
        escenaActiva = botonSeleccionado.id;
        const btnReset = botonSeleccionado;
        setTimeout(() => { btnReset.progreso = 0; btnReset.activado = false; }, 400);
        botonSeleccionado = null;
    }
}