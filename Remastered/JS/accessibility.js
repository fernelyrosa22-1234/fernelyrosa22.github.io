// ==========================================================================
// Script de Accesibilidad: Lector de Voz (Text-to-Speech)
// Este script crea un botón flotante que, al activarse, lee en voz alta 
// los textos de los botones y enlaces cuando el usuario pasa el mouse sobre ellos.
// Ideal para personas con discapacidad visual o para hacer la web más interactiva.
// ==========================================================================

// DOMContentLoaded asegura que este código solo se ejecute cuando 
// toda la estructura HTML de la página haya terminado de cargar.
document.addEventListener('DOMContentLoaded', () => {
    
    // Variable booleana (true/false) que guarda el estado de la voz.
    // Inicia en "false" (apagado) para no asustar al usuario al entrar.
    let voiceEnabled = false;

    // 1. CREACIÓN DEL BOTÓN FLOTANTE
    // Se crea un elemento <button> dinámicamente usando JavaScript
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'voice-accessibility-btn'; // Se le asigna un ID
    toggleBtn.title = 'Activar lectura por voz'; // Texto que sale al dejar el mouse quieto
    
    // Asignación de estilos CSS directamente al botón flotante
    Object.assign(toggleBtn.style, {
        position: 'fixed', // Se queda fijo en la pantalla al hacer scroll
        bottom: '20px',    // A 20 píxeles del borde inferior
        left: '20px',      // A 20 píxeles del borde izquierdo
        width: '50px',
        height: '50px',
        borderRadius: '50%', // Lo hace un círculo perfecto
        backgroundColor: '#333', // Color gris oscuro por defecto
        color: '#fff', // Texto blanco
        border: 'none',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)', // Sombre pequeña
        fontSize: '24px', // Tamaño del icono (emoji)
        cursor: 'pointer', // Cambia el cursor a una manito
        zIndex: '9999', // Asegura que siempre esté por encima de TODO lo demás
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background-color 0.3s, transform 0.2s' // Animación suave
    });
    
    // Se pone el icono de una bocina silenciada como contenido inicial
    toggleBtn.innerHTML = '🔇';
    
    // Se inserta físicamente el botón en el cuerpo (body) de la página HTML
    document.body.appendChild(toggleBtn);

    // 2. EFECTOS VISUALES DEL BOTÓN (HOVER)
    // Cuando el mouse entra al botón, el botón crece un 10%
    toggleBtn.addEventListener('mouseenter', () => {
        toggleBtn.style.transform = 'scale(1.1)';
    });
    // Cuando el mouse sale del botón, regresa a su tamaño normal
    toggleBtn.addEventListener('mouseleave', () => {
        toggleBtn.style.transform = 'scale(1)';
    });

    // 3. FUNCIÓN PRINCIPAL PARA HABLAR (Text-to-Speech)
    // Toma un texto como parámetro y hace que la computadora lo lea.
    function speakText(text) {
        // Si la voz está apagada, la función se detiene y no hace nada.
        if (!voiceEnabled) return;
        
        // Detiene cualquier lectura anterior que la computadora estuviera diciendo.
        // Esto evita que las voces se amontonen si pasas el mouse rápido por varios botones.
        window.speechSynthesis.cancel(); 
        
        // Se crea el objeto de voz con el texto a leer
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES'; // Se configura en Español
        utterance.rate = 1;       // Velocidad normal de lectura (1x)
        
        // Le dice al navegador web que hable
        window.speechSynthesis.speak(utterance);
    }

    // 4. LÓGICA DE ACTIVAR/DESACTIVAR (El click del botón flotante)
    toggleBtn.addEventListener('click', () => {
        // Invierte el estado. Si era false, ahora es true. Si era true, ahora false.
        voiceEnabled = !voiceEnabled;
        
        if (voiceEnabled) {
            // Si se ENCENDIÓ la voz:
            toggleBtn.innerHTML = '🔊'; // Cambia el icono a bocina con sonido
            toggleBtn.style.backgroundColor = '#4CAF50'; // Cambia a verde
            toggleBtn.title = 'Desactivar lectura por voz';
            speakText('Voz de accesibilidad activada'); // Mensaje de bienvenida
        } else {
            // Si se APAGÓ la voz:
            toggleBtn.innerHTML = '🔇'; // Cambia el icono a silenciado
            toggleBtn.style.backgroundColor = '#333'; // Cambia a gris oscuro
            toggleBtn.title = 'Activar lectura por voz';
            window.speechSynthesis.cancel(); // Calla a la computadora inmediatamente
        }
    });

    // 5. DETECCIÓN Y LECTURA DE BOTONES/ENLACES
    // Seleccionamos TODOS los botones y enlaces de la página HTML entera
    const interactiveElements = document.querySelectorAll('button, a, input[type="button"], input[type="submit"]');

    // Recorremos uno por uno los elementos encontrados
    interactiveElements.forEach(el => {
        
        // Evento 1: Cuando el mouse pasa POR ENCIMA del elemento
        el.addEventListener('mouseenter', (e) => {
            if (!voiceEnabled) return; // No hacer nada si está apagado
            
            // Excepción: Evita que el botón flotante se lea a sí mismo para no ser molesto
            if (el.id === 'voice-accessibility-btn') return;

            // Busca el texto que va a leer probando diferentes atributos del HTML 
            // en este orden: aria-label -> title -> texto interno -> value
            let textToRead = el.getAttribute('aria-label') || el.title || el.innerText || el.value;
            
            // Si encontró texto útil, lo manda a leer
            if (textToRead && textToRead.trim() !== '') {
                speakText(textToRead.trim());
            } 
            // Si no tiene texto, y es un enlace (<a>), dice "Enlace"
            else if (el.tagName.toLowerCase() === 'a') {
                speakText('Enlace'); 
            } 
            // Si no tiene texto y es un botón, dice "Botón"
            else if (el.tagName.toLowerCase() === 'button' || el.tagName.toLowerCase() === 'input') {
                speakText('Botón');  
            }
        });

        // Evento 2: Cuando el mouse SALE del elemento
        el.addEventListener('mouseleave', () => {
            if (!voiceEnabled) return;
            // Detiene la voz inmediatamente para que no siga leyendo si ya sacaste el mouse
            window.speechSynthesis.cancel();
        });
        
        // Evento 3: Para accesibilidad de Teclado (Cuando el usuario navega usando la tecla TAB)
        el.addEventListener('focus', (e) => {
            if (!voiceEnabled) return;
            if (el.id === 'voice-accessibility-btn') return;

            let textToRead = el.getAttribute('aria-label') || el.title || el.innerText || el.value;
            if (textToRead && textToRead.trim() !== '') {
                speakText(textToRead.trim());
            }
        });

        // Evento 4: Cuando se pierde el focus del teclado
        el.addEventListener('blur', () => {
            if (!voiceEnabled) return;
            window.speechSynthesis.cancel();
        });
    });
});
