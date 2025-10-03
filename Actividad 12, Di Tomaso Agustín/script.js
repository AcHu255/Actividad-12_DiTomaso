// ===== VARIABLES GLOBALES =====
let animacionActiva = false; // Controla si la animación está en marcha
let modoActual = 1; // Define el modo de dibujo (1, 2 o 3)
let particulas = []; // Array para almacenar partículas en movimiento
let tiempo = 0; // Variable para animaciones basadas en tiempo

// ===== CONFIGURACIÓN INICIAL DE p5.js =====
// Esta función se ejecuta una sola vez al inicio
function setup() {
    // Crea un canvas de 600x600 píxeles
    const canvas = createCanvas(600, 600);
    // Inserta el canvas dentro del div con id "p5-container"
    canvas.parent('p5-container');
    // Establece un fondo gris oscuro inicial
    background(30);
    // Configura el modo de color a HSB (Matiz, Saturación, Brillo)
    colorMode(HSB, 360, 100, 100, 100);
}

// ===== BUCLE PRINCIPAL DE DIBUJO =====
// Esta función se ejecuta continuamente (60 veces por segundo)
function draw() {
    // Solo dibuja si la animación está activa
    if (animacionActiva) {
        // Crea efecto de desvanecimiento gradual
        fill(30, 30, 30, 5);
        noStroke();
        rect(0, 0, width, height);
        
        // Incrementa el tiempo para animaciones
        tiempo += 0.02;
        
        // Ejecuta el modo de dibujo seleccionado
        switch(modoActual) {
            case 1:
                dibujarEstrellasArcoiris();
                break;
            case 2:
                dibujarOndasCirculares();
                break;
            case 3:
                dibujarEspiralesGalacticas();
                break;
        }
        
        // Actualiza y dibuja todas las partículas
        actualizarParticulas();
    }
}

// ===== MODO 1: ESTRELLAS ARCOÍRIS =====
// Dibuja círculos coloridos que siguen el mouse
function dibujarEstrellasArcoiris() {
    // Calcula un color que cambia con el tiempo
    let hue = (frameCount * 2) % 360;
    
    // Configura el color de relleno con transparencia
    fill(hue, 80, 90, 60);
    noStroke();
    
    // Dibuja círculo en la posición del mouse
    let size = 30 + sin(tiempo * 5) * 10; // Tamaño oscilante
    ellipse(mouseX, mouseY, size, size);
    
    // Dibuja círculos adicionales alrededor del mouse
    for (let i = 0; i < 3; i++) {
        let angle = tiempo + i * TWO_PI / 3;
        let x = mouseX + cos(angle) * 40;
        let y = mouseY + sin(angle) * 40;
        fill((hue + i * 60) % 360, 80, 90, 40);
        ellipse(x, y, 20, 20);
    }
}

// ===== MODO 2: ONDAS CIRCULARES =====
// Crea anillos concéntricos que se expanden desde el mouse
function dibujarOndasCirculares() {
    noFill();
    strokeWeight(2);
    
    // Dibuja múltiples anillos con diferentes tamaños
    for (let i = 0; i < 5; i++) {
        // Calcula el radio de cada anillo
        let radio = (frameCount * 2 + i * 30) % 200;
        // Color que varía según el índice del anillo
        let hue = (frameCount + i * 50) % 360;
        stroke(hue, 70, 90, 80 - radio / 3);
        // Dibuja el anillo centrado en el mouse
        ellipse(mouseX, mouseY, radio * 2, radio * 2);
    }
}

// ===== MODO 3: ESPIRALES GALÁCTICAS =====
// Dibuja una espiral que rota y cambia de color
function dibujarEspiralesGalacticas() {
    // Mueve el origen al centro del mouse
    translate(mouseX, mouseY);
    
    // Dibuja una espiral con puntos
    for (let i = 0; i < 50; i++) {
        let angle = tiempo * 2 + i * 0.5;
        let radius = i * 3;
        let x = cos(angle) * radius;
        let y = sin(angle) * radius;
        
        let hue = (i * 7 + frameCount) % 360;
        fill(hue, 80, 90, 70);
        noStroke();
        ellipse(x, y, 8, 8);
    }
    
    // Restaura el sistema de coordenadas
    translate(-mouseX, -mouseY);
}

// ===== SISTEMA DE PARTÍCULAS =====
// Actualiza y dibuja todas las partículas activas
function actualizarParticulas() {
    // Recorre el array de partículas desde el final
    for (let i = particulas.length - 1; i >= 0; i--) {
        let p = particulas[i];
        
        // Actualiza posición de la partícula
        p.x += p.vx;
        p.y += p.vy;
        p.vida -= 1;
        
        // Dibuja la partícula
        fill(p.hue, 80, 90, p.vida);
        noStroke();
        ellipse(p.x, p.y, p.size, p.size);
        
        // Elimina partículas que terminaron su vida
        if (p.vida <= 0) {
            particulas.splice(i, 1);
        }
    }
}

// ===== EVENTO DE CLIC DEL MOUSE =====
// Se ejecuta cuando el usuario hace clic en el canvas
function mousePressed() {
    if (animacionActiva) {
        // Crea 20 partículas nuevas en la posición del clic
        for (let i = 0; i < 20; i++) {
            particulas.push({
                x: mouseX,
                y: mouseY,
                vx: random(-3, 3), // Velocidad horizontal aleatoria
                vy: random(-3, 3), // Velocidad vertical aleatoria
                size: random(5, 15), // Tamaño aleatorio
                hue: random(360), // Color aleatorio
                vida: 100 // Duración de la partícula
            });
        }
    }
}

// ===== PROCESAMIENTO CON Processing.js =====
// Sketch alternativo usando Processing.js
var sketchProc = function(processing) {
    // Configuración del canvas de Processing
    processing.setup = function() {
        processing.size(600, 600);
        processing.background(30);
    };
    
    // Bucle de dibujo de Processing (no se usa activamente)
    processing.draw = function() {
        // Se mantiene para compatibilidad
    };
};

// Inicializa Processing.js en el mismo contenedor
// (En este proyecto, p5.js es la biblioteca principal)
window.addEventListener('load', function() {
    var canvasElement = document.querySelector('#p5-container canvas');
    if (canvasElement) {
        // Crea instancia de Processing (comentado para evitar conflictos)
        // var processingInstance = new Processing(canvasElement, sketchProc);
    }
});

// ===== INTERACCIÓN CON BOTONES =====

// Botón: Iniciar/Pausar Animación
document.getElementById("start-button").addEventListener("click", function() {
    animacionActiva = !animacionActiva;
    
    if (animacionActiva) {
        this.textContent = "⏸️ Pausar Animación";
        this.style.background = "linear-gradient(135deg, #f093fb, #f5576c)";
    } else {
        this.textContent = "🚀 Iniciar Animación";
        this.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
    }
});

// Botón: Limpiar Canvas
document.getElementById("clear-button").addEventListener("click", function() {
    background(30);
    particulas = []; // Elimina todas las partículas
});

// Botón: Cambiar Modo de Dibujo
document.getElementById("mode-button").addEventListener("click", function() {
    // Cambia entre los 3 modos disponibles
    modoActual = (modoActual % 3) + 1;
    
    // Actualiza el indicador de modo
    const indicador = document.getElementById("mode-indicator");
    const modos = [
        "Estrellas Arcoíris 🌈",
        "Ondas Circulares 〰️",
        "Espirales Galácticas 🌀"
    ];
    indicador.textContent = "Modo: " + modos[modoActual - 1];
    
    // Limpia el canvas al cambiar de modo
    background(30);
    particulas = [];
});