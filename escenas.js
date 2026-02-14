let escenaActiva = null;

function dibujarEscenaEspecial(ctx, w, h) {
    if (!escenaActiva) return;

    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, w, h);

    const margin = 40;
    const boxW = Math.min(600, w - margin * 2);
    const boxX = w / 2 - boxW / 2;
    const boxY = 50; // Subimos un poco la caja
    const boxH = h - 140; // Le damos más altura

    ctx.fillStyle = "rgba(255, 182, 193, 0.45)";
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    let titulo = "";
    let mensaje = "";

    switch (escenaActiva) {
        case 1:
            titulo = "¿ME AMAS? :3";
            mensaje = "¡Menos mal! Porque ya estaba practicando mi cara de drama frente al espejo y no me salía tan bien. Me haces más feliz que un perrito con dos colas o que encontrar dinero en un pantalón que no usaba hace mil años.\n\nPrometo amarte incluso cuando tengas hambre y te pongas de mal humor, o cuando me quites la manta en la noche. Gracias por decir que sí, ahora oficialmente no acepto devoluciones. ¡Te amo! ❤️✨";
            break;
        case 2:
            titulo = "¿NO ME AMAS? :(";
            mensaje = "¿Cómo? ¿He oído bien? ¿Acaso escucho el sonido de mi corazón rompiéndose en mil pedazos de cristal? 💔\n\n¡Oh, cruel destino! Me dejas aquí, solo, en este desierto de indiferencia, donde mis lágrimas podrían llenar una piscina olímpica. ¡Llamen a las noticias! ¡Pongan música triste de violines! Ya veo que mi destino es convertirme en ese señor que vive con 17 gatos y les cuenta sus penas a las plantas.\n\nPero está bien, no te preocupes por mí... solo me quedaré aquí, mirando al infinito con la mirada perdida y suspirando cada cinco segundos para que notes mi sufrimiento. ¡Qué injusta es la vida! 🎭😭✨";
            break;
        case 3:
            titulo = "FELIZ SAN VALENTÍN CARIÑO";
            mensaje = "❤️ Mi amor, feliz San Valentín 🌹\n\nHoy, 14 de febrero, no puedo evitar sentir un nudo en el pecho al recordar que no estamos en el mismo lugar. La distancia es un reto que nos pone la vida, y aunque a veces se siente pesada y nos separa por miles de kilómetros, quiero que sepas que mi corazón sigue estando exactamente donde tú estás. 🌎✈️💔\n\nSé que no somos perfectos. Sé que a veces las nubes grises aparecen y terminamos peleando por tonterías o por la misma frustración de no poder abrazarnos. Pero, incluso en esos momentos, mi amor por ti no cambia ni un poquito. Te elijo a ti una y mil veces. 👩‍❤️‍👨🔥\n\nPor cierto, amor... ya que estoy estudiando tanto sobre 'sistemas inteligentes', estoy intentando programar un algoritmo para que nos teletransporte y así dejar de pelear por videollamada. 🤖💻 Pero mientras descifro el código (o mientras mi jefe me deja libre un ratito), te pido que me tengas paciencia si el trabajo y los libros me quitan tiempo. ¡Prometo que no hay sistema operativo más importante para mí que el que tenemos los dos! 😅⚙️\n\nPerdóname si a veces el trabajo y los estudios me absorben. A veces voy contra el reloj, pero cada esfuerzo que hago es pensando en nuestro futuro, en que pronto esa distancia sea solo un recuerdo y no nuestra realidad. 📚💼⏳\n\nEres mi motor y mi persona favorita. Gracias por tener paciencia, por esperarme y por amarme así. Te amo demasiado, hoy más que ayer y mucho menos que mañana. 💖✨\n\n¡Feliz día, mi vida! 💋🏠💕";
            break;
        case 4:
            titulo = "¿GO UNA DOCENA DE BBS?";
            mensaje = "¡Esa es la respuesta que esperaba de alguien con tan buen gusto! Obviamente, con mis genes de calidad premium y tu excelente actitud, no vamos a tener hijos, ¡vamos a fundar una nueva civilización! 👑\n\nPrepárate, porque nuestra casa va a parecer una guardería con esteroides. Yo ya me veo dirigiendo los entrenamientos, repartiendo uniformes y dando discursos motivacionales cada mañana. Seremos la envidia de todo el vecindario.\n\nVete despidiendo del silencio y del espacio en el auto, porque el 'Imperio de los 12' acaba de recibir luz verde. ¡Soy simplemente increíble y tú acabas de tomar la mejor decisión de tu vida! 😎👶⚽";
            break;
    }

    ctx.font = "bold 20px Arial";
    ctx.fillText(titulo, w / 2, boxY + 20);
    
    // Configuración específica para que el texto del botón 3 quepa
    let fontSize = (escenaActiva === 3) ? 11.5 : 15;
    let lineH = (escenaActiva === 3) ? 15 : 22;
    
    ctx.font = fontSize + "px Arial";
    wrapText(ctx, mensaje, w / 2, boxY + 55, boxW - 40, lineH);

    // Botón VOLVER
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.beginPath();
    ctx.roundRect(w / 2 - 60, boxY + boxH + 15, 120, 35, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "white";
    ctx.font = "bold 13px Arial";
    ctx.textBaseline = "middle";
    ctx.fillText("VOLVER", w / 2, boxY + boxH + 32);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    let lines = text.split('\n');
    for (let i = 0; i < lines.length; i++) {
        let words = lines[i].split(' ');
        let line = '';
        for (let n = 0; n < words.length; n++) {
            let testLine = line + words[n] + ' ';
            if (ctx.measureText(testLine).width > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
        y += lineHeight;
    }
}