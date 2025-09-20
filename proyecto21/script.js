document.addEventListener('DOMContentLoaded', function() {

    const letterContentEl = document.getElementById('letter-content');
    const heartEl = document.querySelector('.heart');
    const heartPath = document.getElementById('heart-path');

    /* MODIFICAR: El mensaje de la carta */
    const text = "Para mi niña linda,\n\n" +
        "Bueno ya me conoces lo menso que soy jajaja. Llevo muchos días planeando esta sorpresa, espero que te guste uwu.\n\n" +
        "Ha pasado mucho tiempo desde la primera vez que intercambiamos palabras. De hecho, aún recuerdo con mucho cariño ese momento inicial, hemos pasado por muchas situaciones, hemos creado muchos momentos juntos y pues sabes que se me complica un poco expresarme bien en llamada por eso este tipo de mensajes lo digo así por texto jajaja.\n\n" +
        "Estoy completamente feliz de haberte encontrado y pues te repetiré lo mismo que te dije la primera vez que te confese mis sentimientos hacia ti: “Se que puede sonar loco jajaja, pero yo siento que te conocía desde antes, como si nos conociéramos desde una vida pasada y desde entonces mi alma ansiaba poder encontrarte. Y ahora que por fin estamos juntos siento una emoción indescriptible. Pero estoy seguro de que estas palabras resumen muy bien todo: Te amo❤️”\n\n" +
        "Te agradezco muchísimo por la sorpresa que me diste, cuando me la entregaron no sabía que decirte XD, pues me ganaba los nervios y me temblaba las manos. Pero déjame decirte que me gustó mucho, muchísimo; me sacaste unas lágrimas niña loquita. Quiero que sepas que ese momento quedara marcado para siempre en mi mente y en mi corazón. \n\n" +
        "Trate de hacer corto este mensaje porque ya sabes como soy de extenso con mis palabras XD, pero bueno quiero que siempre tengas esto presente tanto en tu mente como en tu corazón: “Te amo y siempre lo haré, sabes que cuentas conmigo para todo y que siempre estaré ahí presente para cuando más lo necesites. Tal vez no sea el chico más atractivo o el más atlético o el más inteligente o el más divertido, pero hay algo que sí sé que soy, soy aquel que te ama tal y como eres. Podre ser algo torpe y a veces loquito jajaja, pero mis sentimientos por ti son sinceros y pues te lo dije aquella vez, no soy solo palabras bonitas también con cada acción que hago intento acercarme cada vez más a ti y la gran prueba de mi amor será cuando por fin me puedas ver en enero, muero de ganas por tenerte cerca uwu. Eres y siempre serás mi linda niña Mary ❤️”\n" ;

    /* MODIFICAR: Velocidad de escritura */
    const typingSpeed = 30;

    const heartPathLength = heartPath.getTotalLength();
    heartPath.style.strokeDasharray = heartPathLength;
    heartPath.style.strokeDashoffset = heartPathLength;

    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            letterContentEl.innerHTML += text.charAt(i);
            const progress = i / (text.length - 1);
            const newDashoffset = heartPathLength * (1 - progress);
            heartPath.style.strokeDashoffset = newDashoffset;
            i++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            letterContentEl.classList.add('typing-done');
            heartEl.classList.add('finished');
        }
    }

    typeWriter();

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        document.body.appendChild(sparkle);

        const size = Math.random() * 6 + 2;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;

        sparkle.style.left = `${x - size / 2}px`;
        sparkle.style.top = `${y - size / 2}px`;

        const randomX = Math.random() * 40 - 20;
        const randomY = Math.random() * 40 - 20;

        sparkle.addEventListener('animationend', () => {
            sparkle.remove();
        });
    }

    document.addEventListener('mousemove', (e) => {
        createSparkle(e.clientX, e.clientY);
    });

    document.addEventListener('touchmove', (e) => {

        if (e.touches.length > 0) {
            createSparkle(e.touches[0].clientX, e.touches[0].clientY);
        }
    });
});
                            
                        
