// Variables globales
let currentQuizQuestion = 0;
let quizAnswers = [];
let dragDropAnswers = {};

// Sistema de moléculas flotantes
let molecules = [];
let animationId;

// Crear moléculas dinámicamente
function createMolecules() {
    const container = document.getElementById('molecules-container');
    if (!container) return;
    
    // Crear moléculas principales (20)
    for (let i = 0; i < 20; i++) {
        const molecule = document.createElement('div');
        molecule.className = 'molecule-bg';
        molecule.id = `molecule-${i + 1}`;
        
        // Posición aleatoria
        molecule.style.left = Math.random() * 100 + '%';
        molecule.style.top = Math.random() * 100 + '%';
        
        // Propiedades de movimiento
        molecule.vx = (Math.random() - 0.5) * 2; // velocidad x
        molecule.vy = (Math.random() - 0.5) * 2; // velocidad y
        molecule.x = parseFloat(molecule.style.left);
        molecule.y = parseFloat(molecule.style.top);
        
        container.appendChild(molecule);
        molecules.push(molecule);
    }
    
    // Crear moléculas pequeñas (15)
    for (let i = 0; i < 15; i++) {
        const molecule = document.createElement('div');
        molecule.className = 'molecule-bg small';
        molecule.id = `small-molecule-${i + 1}`;
        
        // Posición aleatoria
        molecule.style.left = Math.random() * 100 + '%';
        molecule.style.top = Math.random() * 100 + '%';
        
        // Propiedades de movimiento (más rápidas)
        molecule.vx = (Math.random() - 0.5) * 3;
        molecule.vy = (Math.random() - 0.5) * 3;
        molecule.x = parseFloat(molecule.style.left);
        molecule.y = parseFloat(molecule.style.top);
        
        container.appendChild(molecule);
        molecules.push(molecule);
    }
}

// Animar moléculas
function animateMolecules() {
    molecules.forEach(molecule => {
        // Actualizar posición
        molecule.x += molecule.vx;
        molecule.y += molecule.vy;
        
        // Rebotar en los bordes
        if (molecule.x <= 0 || molecule.x >= 100) {
            molecule.vx *= -1;
            molecule.x = Math.max(0, Math.min(100, molecule.x));
        }
        if (molecule.y <= 0 || molecule.y >= 100) {
            molecule.vy *= -1;
            molecule.y = Math.max(0, Math.min(100, molecule.y));
        }
        
        // Aplicar nueva posición
        molecule.style.left = molecule.x + '%';
        molecule.style.top = molecule.y + '%';
        
        // Efecto de pulsación
        const scale = 1 + Math.sin(Date.now() * 0.002 + molecule.x) * 0.2;
        molecule.style.transform = `scale(${scale})`;
        
        // Efecto de opacidad
        const opacity = 0.6 + Math.sin(Date.now() * 0.001 + molecule.y) * 0.3;
        molecule.style.opacity = opacity;
    });
    
    animationId = requestAnimationFrame(animateMolecules);
}

// Inicializar moléculas
function initializeMolecules() {
    createMolecules();
    animateMolecules();
}

// Funciones de interactividad para variables y leyes
function toggleVariable(variableName) {
    console.log('Toggling variable:', variableName);
    
    // Obtener todos los elementos de variables
    const pressureItem = document.querySelector('[onclick="toggleVariable(\'pressure\')"]');
    const volumeItem = document.querySelector('[onclick="toggleVariable(\'volume\')"]');
    const molesItem = document.querySelector('[onclick="toggleVariable(\'moles\')"]');
    const constantItem = document.querySelector('[onclick="toggleVariable(\'constant\')"]');
    const temperatureItem = document.querySelector('[onclick="toggleVariable(\'temperature\')"]');
    
    // Determinar cuál es el elemento objetivo
    let targetItem = null;
    switch(variableName) {
        case 'pressure':
            targetItem = pressureItem;
            break;
        case 'volume':
            targetItem = volumeItem;
            break;
        case 'moles':
            targetItem = molesItem;
            break;
        case 'constant':
            targetItem = constantItem;
            break;
        case 'temperature':
            targetItem = temperatureItem;
            break;
    }
    
    if (!targetItem) {
        console.error('Target item not found:', variableName);
        return;
    }
    
    // Si el elemento objetivo ya está activo, cerrarlo
    if (targetItem.classList.contains('active')) {
        targetItem.classList.remove('active');
        console.log('Closed:', variableName);
        return;
    }
    
    // Cerrar todos los otros elementos primero
    [pressureItem, volumeItem, molesItem, constantItem, temperatureItem].forEach(item => {
        if (item && item !== targetItem) {
            item.classList.remove('active');
        }
    });
    
    // Abrir solo el elemento seleccionado
    targetItem.classList.add('active');
    console.log('Opened:', variableName);
}

function toggleLaw(lawName) {
    const lawItem = document.querySelector(`[onclick="toggleLaw('${lawName}')"]`);
    const content = document.getElementById(`${lawName}-content`);
    
    if (lawItem.classList.contains('active')) {
        // Cerrar
        lawItem.classList.remove('active');
        content.style.maxHeight = '0';
    } else {
        // Cerrar otros elementos abiertos
        document.querySelectorAll('.law-item.active').forEach(item => {
            item.classList.remove('active');
            const otherContent = item.querySelector('.law-content');
            if (otherContent) {
                otherContent.style.maxHeight = '0';
            }
        });
        
        // Abrir el seleccionado
        lawItem.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
    }
}


// Funciones para datos y sugerencias desplegables
function toggleData(exerciseId) {
    const toggle = document.querySelector(`[onclick="toggleData('${exerciseId}')"]`);
    const data = document.getElementById(`${exerciseId}-data`);
    
    if (data.classList.contains('hidden')) {
        data.classList.remove('hidden');
        toggle.classList.add('active');
    } else {
        data.classList.add('hidden');
        toggle.classList.remove('active');
    }
}

function toggleHints(exerciseId) {
    const toggle = document.querySelector(`[onclick="toggleHints('${exerciseId}')"]`);
    const hints = document.getElementById(`${exerciseId}-hints`);
    
    if (hints.classList.contains('hidden')) {
        hints.classList.remove('hidden');
        toggle.classList.add('active');
    } else {
        hints.classList.add('hidden');
        toggle.classList.remove('active');
    }
}

// Funciones de interactividad para el video
function toggleVideoInfo() {
    const content = document.getElementById('video-info-content');
    const tipsContent = document.getElementById('video-tips-content');
    
    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'block';
        tipsContent.style.display = 'none';
    } else {
        content.style.display = 'none';
    }
}

function toggleVideoTips() {
    const content = document.getElementById('video-tips-content');
    const infoContent = document.getElementById('video-info-content');
    
    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'block';
        infoContent.style.display = 'none';
    } else {
        content.style.display = 'none';
    }
}

function toggleQuestion(questionId) {
    const questionItem = document.querySelector(`[onclick="toggleQuestion('${questionId}')"]`);
    const answer = document.getElementById(`${questionId}-answer`);
    const icon = questionItem.querySelector('.question-header i');
    
    if (questionItem.classList.contains('active')) {
        // Cerrar
        questionItem.classList.remove('active');
        answer.style.maxHeight = '0';
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Cerrar otros elementos abiertos
        document.querySelectorAll('.question-item.active').forEach(item => {
            item.classList.remove('active');
            const otherAnswer = item.querySelector('.question-answer');
            const otherIcon = item.querySelector('.question-header i');
            if (otherAnswer) {
                otherAnswer.style.maxHeight = '0';
            }
            if (otherIcon) {
                otherIcon.style.transform = 'rotate(0deg)';
            }
        });
        
        // Abrir el seleccionado
        questionItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Datos del quiz
const quizQuestions = [
    {
        question: "¿Cuál es la ecuación de la ley de los gases ideales?",
        options: [
            "PV = nRT",
            "P = nRT/V",
            "V = nRT/P",
            "T = PV/nR"
        ],
        correct: 0,
        explanation: "La ecuación PV = nRT relaciona presión (P), volumen (V), cantidad de sustancia (n), constante universal de los gases (R) y temperatura (T)."
    },
    {
        question: "¿Cuál es el valor de la constante universal de los gases (R)?",
        options: [
            "8.314 J/mol·K",
            "0.0821 L·atm/mol·K",
            "1.987 cal/mol·K",
            "Todas las anteriores son correctas"
        ],
        correct: 3,
        explanation: "La constante R tiene diferentes valores dependiendo de las unidades utilizadas. Todas las opciones son correctas."
    },
    {
        question: "¿Qué ley de los gases se aplica cuando la temperatura es constante?",
        options: [
            "Ley de Charles",
            "Ley de Gay-Lussac",
            "Ley de Boyle",
            "Ley de Avogadro"
        ],
        correct: 2,
        explanation: "La Ley de Boyle establece que P₁V₁ = P₂V₂ cuando la temperatura se mantiene constante."
    },
    {
        question: "¿A qué temperatura en Kelvin corresponde 0°C?",
        options: [
            "273 K",
            "0 K",
            "100 K",
            "373 K"
        ],
        correct: 0,
        explanation: "0°C = 273.15 K. Para cálculos prácticos se usa 273 K."
    },
    {
        question: "¿Qué sucede con el volumen de un gas si la presión se duplica manteniendo la temperatura constante?",
        options: [
            "El volumen se duplica",
            "El volumen se reduce a la mitad",
            "El volumen no cambia",
            "El volumen se cuadruplica"
        ],
        correct: 1,
        explanation: "Según la Ley de Boyle, si la presión se duplica, el volumen se reduce a la mitad para mantener constante el producto PV."
    }
];

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeDragDrop();
    initializeQuiz();
    initializeMolecules();
});

// Navegación suave
function initializeNavigation() {
    // Navegación por menú
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Menú hamburguesa para móviles
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Scroll suave para botón CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            scrollToSection('conceptos');
        });
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70; // Ajuste para navbar fijo
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Simulador interactivo mejorado
function initializeSimulator() {
    const pressureInput = document.getElementById('pressure-input');
    const volumeInput = document.getElementById('volume-input');
    const molesInput = document.getElementById('moles-input');
    const temperatureInput = document.getElementById('temperature-input');
    const calculateBtn = document.getElementById('calculate-btn');
    const piston = document.getElementById('piston');
    const gasMolecules = document.getElementById('gas-molecules');
    const validationValue = document.getElementById('validation-value');

    // Variables para el simulador
    let molecules = [];
    let animationId;

    // Crear moléculas de gas iniciales
    createGasMolecules();

    // Event listeners para inputs
    [pressureInput, volumeInput, molesInput, temperatureInput].forEach(input => {
        input.addEventListener('input', updateSimulator);
    });

    calculateBtn.addEventListener('click', calculateGasProperties);

    function createGasMolecules() {
        gasMolecules.innerHTML = '';
        molecules = [];
        
        const moles = parseFloat(molesInput.value) || 1;
        const numMolecules = Math.min(Math.max(Math.round(moles * 10), 5), 50);
        
        for (let i = 0; i < numMolecules; i++) {
            const molecule = document.createElement('div');
            molecule.className = 'molecule';
            molecule.style.width = '8px';
            molecule.style.height = '8px';
            molecule.style.backgroundColor = '#2563eb';
            molecule.style.borderRadius = '50%';
            molecule.style.position = 'absolute';
            molecule.style.transition = 'all 0.3s ease';
            
            // Posición inicial aleatoria
            molecule.x = Math.random() * 280;
            molecule.y = Math.random() * 200 + 80;
            molecule.vx = (Math.random() - 0.5) * 4;
            molecule.vy = (Math.random() - 0.5) * 4;
            
            molecule.style.left = molecule.x + 'px';
            molecule.style.top = molecule.y + 'px';
            
            gasMolecules.appendChild(molecule);
            molecules.push(molecule);
        }
        
        startAnimation();
    }

    function startAnimation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        
        function animate() {
            const temperature = parseFloat(temperatureInput.value) || 273;
            const volume = parseFloat(volumeInput.value) || 22.4;
            const pressure = parseFloat(pressureInput.value) || 1;
            
            // Calcular velocidad basada en temperatura (proporcional a √T)
            const speedFactor = Math.sqrt(temperature / 273);
            
            // Calcular dimensiones del contenedor basadas en volumen
            const containerWidth = Math.min(Math.max(volume * 2, 200), 400);
            const containerHeight = Math.min(Math.max(volume * 1.5, 150), 300);
            
            molecules.forEach(molecule => {
                // Actualizar velocidad basada en temperatura
                molecule.vx *= speedFactor;
                molecule.vy *= speedFactor;
                
                // Actualizar posición
                molecule.x += molecule.vx;
                molecule.y += molecule.vy;
                
                // Rebote en las paredes del contenedor
                if (molecule.x <= 0 || molecule.x >= containerWidth - 8) {
                    molecule.vx *= -1;
                    molecule.x = Math.max(0, Math.min(containerWidth - 8, molecule.x));
                }
                if (molecule.y <= 80 || molecule.y >= containerHeight + 80 - 8) {
                    molecule.vy *= -1;
                    molecule.y = Math.max(80, Math.min(containerHeight + 80 - 8, molecule.y));
                }
                
                // Aplicar presión (fuerza hacia las paredes)
                const pressureForce = pressure * 0.1;
                if (molecule.x < containerWidth / 2) {
                    molecule.vx += pressureForce;
                } else {
                    molecule.vx -= pressureForce;
                }
                
                // Limitar velocidad máxima
                const maxSpeed = 8;
                const speed = Math.sqrt(molecule.vx * molecule.vx + molecule.vy * molecule.vy);
                if (speed > maxSpeed) {
                    molecule.vx = (molecule.vx / speed) * maxSpeed;
                    molecule.vy = (molecule.vy / speed) * maxSpeed;
                }
                
                // Actualizar posición visual
                molecule.style.left = molecule.x + 'px';
                molecule.style.top = molecule.y + 'px';
                
                // Resetear velocidad para próxima iteración
                molecule.vx /= speedFactor;
                molecule.vy /= speedFactor;
            });
            
            animationId = requestAnimationFrame(animate);
        }
        
        animate();
    }

    function updateSimulator() {
        const pressure = parseFloat(pressureInput.value) || 1;
        const volume = parseFloat(volumeInput.value) || 22.4;
        const moles = parseFloat(molesInput.value) || 1;
        const temperature = parseFloat(temperatureInput.value) || 273;

        // Actualizar posición del pistón basada en el volumen
        const maxHeight = 300;
        const minHeight = 50;
        const pistonHeight = Math.max(minHeight, maxHeight - (volume / 100) * (maxHeight - minHeight));
        piston.style.height = pistonHeight + 'px';
        piston.style.top = (maxHeight - pistonHeight) + 'px';

        // Recrear moléculas si cambió el número de moles
        const currentMoles = molecules.length / 10;
        if (Math.abs(currentMoles - moles) > 0.1) {
            createGasMolecules();
        }

        // Calcular PV/nRT en tiempo real
        const R = 0.0821; // L·atm/mol·K (más apropiado para las unidades)
        const PVnRT = (pressure * volume) / (moles * R * temperature);
        validationValue.textContent = PVnRT.toFixed(3);
        
        // Feedback visual
        if (Math.abs(PVnRT - 1) < 0.05) {
            validationValue.style.color = '#10b981';
            validationValue.style.fontWeight = 'bold';
        } else if (Math.abs(PVnRT - 1) < 0.2) {
            validationValue.style.color = '#f59e0b';
            validationValue.style.fontWeight = 'normal';
        } else {
            validationValue.style.color = '#ef4444';
            validationValue.style.fontWeight = 'normal';
        }
    }

    function calculateGasProperties() {
        const pressure = parseFloat(pressureInput.value);
        const volume = parseFloat(volumeInput.value);
        const moles = parseFloat(molesInput.value);
        const temperature = parseFloat(temperatureInput.value);

        // Validar entrada
        if (pressure <= 0 || volume <= 0 || moles <= 0 || temperature <= 0) {
            alert('Por favor, ingrese valores positivos para todas las variables.');
            return;
        }

        // Calcular propiedades usando unidades consistentes
        const R = 0.0821; // L·atm/mol·K
        const PVnRT = (pressure * volume) / (moles * R * temperature);
        
        // Mostrar resultados con explicación
        validationValue.textContent = PVnRT.toFixed(3);
        
        // Feedback visual mejorado
        if (Math.abs(PVnRT - 1) < 0.05) {
            validationValue.style.color = '#10b981';
            validationValue.style.fontWeight = 'bold';
            validationValue.textContent += ' ✓ (Gas ideal)';
        } else if (Math.abs(PVnRT - 1) < 0.2) {
            validationValue.style.color = '#f59e0b';
            validationValue.style.fontWeight = 'normal';
            validationValue.textContent += ' ⚠ (Cerca del ideal)';
        } else {
            validationValue.style.color = '#ef4444';
            validationValue.style.fontWeight = 'normal';
            validationValue.textContent += ' ✗ (Desviación significativa)';
        }

        // Mostrar información adicional
        const additionalInfo = document.createElement('div');
        additionalInfo.style.marginTop = '10px';
        additionalInfo.style.padding = '10px';
        additionalInfo.style.backgroundColor = '#f3f4f6';
        additionalInfo.style.borderRadius = '5px';
        additionalInfo.style.fontSize = '0.9rem';
        
        const density = (moles * 28.97) / volume; // Densidad aproximada en g/L
        additionalInfo.innerHTML = `
            <strong>Información adicional:</strong><br>
            • Densidad aproximada: ${density.toFixed(2)} g/L<br>
            • Energía cinética promedio: ${(1.5 * 8.314 * temperature / 1000).toFixed(2)} kJ/mol<br>
            • Velocidad cuadrática media: ${Math.sqrt(3 * 8.314 * temperature / 0.02897).toFixed(0)} m/s
        `;
        
        // Remover información anterior si existe
        const existingInfo = document.querySelector('.additional-info');
        if (existingInfo) {
            existingInfo.remove();
        }
        
        additionalInfo.className = 'additional-info';
        document.querySelector('.results-section').appendChild(additionalInfo);
    }
}

// Demostración interactiva mejorada
function initializeInteractiveDemo() {
    const tempSlider = document.getElementById('temp-slider');
    const pressureSlider = document.getElementById('pressure-slider');
    const tempValue = document.getElementById('temp-value');
    const pressureValue = document.getElementById('pressure-value');
    const particles = document.querySelectorAll('.gas-particle');
    const gasContainer = document.querySelector('.gas-container');

    // Variables para la animación
    let animationId;
    let particlePositions = [];

    // Inicializar posiciones de partículas
    initializeParticles();

    tempSlider.addEventListener('input', function() {
        const temp = parseFloat(this.value);
        tempValue.textContent = temp;
        updateTemperature(temp);
    });

    pressureSlider.addEventListener('input', function() {
        const pressure = parseFloat(this.value);
        pressureValue.textContent = pressure;
        updatePressure(pressure);
    });

    function initializeParticles() {
        particles.forEach((particle, index) => {
            particlePositions[index] = {
                x: Math.random() * 280,
                y: Math.random() * 180 + 20,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                element: particle
            };
            
            particle.style.left = particlePositions[index].x + 'px';
            particle.style.top = particlePositions[index].y + 'px';
        });
        
        startParticleAnimation();
    }

    function startParticleAnimation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        
        function animate() {
            const temp = parseFloat(tempSlider.value) || 300;
            const pressure = parseFloat(pressureSlider.value) || 1;
            
            // Factor de velocidad basado en temperatura (proporcional a √T)
            const speedFactor = Math.sqrt(temp / 300);
            
            // Factor de compresión basado en presión
            const compressionFactor = 1 / pressure;
            
            particlePositions.forEach(particle => {
                // Actualizar velocidad basada en temperatura
                particle.vx *= speedFactor;
                particle.vy *= speedFactor;
                
                // Actualizar posición
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Rebote en las paredes (considerando compresión)
                const containerWidth = 300 * compressionFactor;
                const containerHeight = 200 * compressionFactor;
                
                if (particle.x <= 0 || particle.x >= containerWidth - 8) {
                    particle.vx *= -1;
                    particle.x = Math.max(0, Math.min(containerWidth - 8, particle.x));
                }
                if (particle.y <= 20 || particle.y >= containerHeight + 20 - 8) {
                    particle.vy *= -1;
                    particle.y = Math.max(20, Math.min(containerHeight + 20 - 8, particle.y));
                }
                
                // Aplicar efecto de presión (fuerza hacia el centro)
                const centerX = containerWidth / 2;
                const centerY = containerHeight / 2 + 20;
                const pressureForce = pressure * 0.05;
                
                if (particle.x < centerX) {
                    particle.vx += pressureForce;
                } else {
                    particle.vx -= pressureForce;
                }
                
                if (particle.y < centerY) {
                    particle.vy += pressureForce;
                } else {
                    particle.vy -= pressureForce;
                }
                
                // Limitar velocidad máxima
                const maxSpeed = 6;
                const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
                if (speed > maxSpeed) {
                    particle.vx = (particle.vx / speed) * maxSpeed;
                    particle.vy = (particle.vy / speed) * maxSpeed;
                }
                
                // Actualizar posición visual
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
                
                // Resetear velocidad para próxima iteración
                particle.vx /= speedFactor;
                particle.vy /= speedFactor;
            });
            
            animationId = requestAnimationFrame(animate);
        }
        
        animate();
    }

    function updateTemperature(temp) {
        // Cambiar color de las partículas basado en temperatura
        particles.forEach(particle => {
            if (temp < 200) {
                particle.style.backgroundColor = '#3b82f6'; // Azul frío
            } else if (temp < 400) {
                particle.style.backgroundColor = '#f59e0b'; // Amarillo cálido
            } else {
                particle.style.backgroundColor = '#ef4444'; // Rojo caliente
            }
        });
        
        // Mostrar información educativa
        showTemperatureInfo(temp);
    }

    function updatePressure(pressure) {
        // Cambiar tamaño del contenedor basado en presión
        const scale = 1 / pressure;
        gasContainer.style.transform = `scale(${scale})`;
        
        // Mostrar información educativa
        showPressureInfo(pressure);
    }

    function showTemperatureInfo(temp) {
        let infoDiv = document.querySelector('.temp-info');
        if (!infoDiv) {
            infoDiv = document.createElement('div');
            infoDiv.className = 'temp-info';
            infoDiv.style.position = 'absolute';
            infoDiv.style.top = '10px';
            infoDiv.style.right = '10px';
            infoDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            infoDiv.style.padding = '10px';
            infoDiv.style.borderRadius = '5px';
            infoDiv.style.fontSize = '0.8rem';
            infoDiv.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            gasContainer.appendChild(infoDiv);
        }
        
        const kineticEnergy = (3/2) * 8.314 * temp / 1000; // kJ/mol
        const rmsSpeed = Math.sqrt(3 * 8.314 * temp / 0.02897); // m/s
        
        infoDiv.innerHTML = `
            <strong>Temperatura: ${temp} K</strong><br>
            Energía cinética: ${kineticEnergy.toFixed(2)} kJ/mol<br>
            Velocidad RMS: ${rmsSpeed.toFixed(0)} m/s
        `;
    }

    function showPressureInfo(pressure) {
        let infoDiv = document.querySelector('.pressure-info');
        if (!infoDiv) {
            infoDiv = document.createElement('div');
            infoDiv.className = 'pressure-info';
            infoDiv.style.position = 'absolute';
            infoDiv.style.bottom = '10px';
            infoDiv.style.left = '10px';
            infoDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            infoDiv.style.padding = '10px';
            infoDiv.style.borderRadius = '5px';
            infoDiv.style.fontSize = '0.8rem';
            infoDiv.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            gasContainer.appendChild(infoDiv);
        }
        
        const pressurePa = pressure * 101325; // Convertir a Pa
        const pressureBar = pressure * 1.01325; // Convertir a bar
        
        infoDiv.innerHTML = `
            <strong>Presión: ${pressure} atm</strong><br>
            ${pressurePa.toFixed(0)} Pa<br>
            ${pressureBar.toFixed(3)} bar
        `;
    }
}

// Sistema de arrastrar y soltar
function initializeDragDrop() {
    const draggableItems = document.querySelectorAll('.draggable-item');
    const dropZones = document.querySelectorAll('.drop-zone');

    draggableItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', handleDragOver);
        zone.addEventListener('drop', handleDrop);
        zone.addEventListener('dragenter', handleDragEnter);
        zone.addEventListener('dragleave', handleDragLeave);
    });
}

function handleDragStart(e) {
    e.target.classList.add('dragging');
    e.dataTransfer.setData('text/plain', e.target.dataset.law);
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    e.preventDefault();
    e.target.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.target.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.target.classList.remove('drag-over');
    
    const law = e.dataTransfer.getData('text/plain');
    const dropZone = e.target;
    
    // Verificar si es la respuesta correcta
    if (dropZone.dataset.law === law) {
        dropZone.classList.add('correct');
        dropZone.innerHTML = `<span>${law === 'boyle' ? 'P₁V₁ = P₂V₂' : law === 'charles' ? 'V₁/T₁ = V₂/T₂' : 'P₁/T₁ = P₂/T₂'}</span>`;
        dragDropAnswers[law] = true;
    } else {
        dropZone.classList.add('incorrect');
        setTimeout(() => {
            dropZone.classList.remove('incorrect');
        }, 1000);
    }
    
    // Verificar si todas las respuestas son correctas
    checkDragDropCompletion();
}

function checkDragDropCompletion() {
    const correctAnswers = Object.keys(dragDropAnswers).length;
    if (correctAnswers === 3) {
        const feedback = document.getElementById('ex3-feedback');
        feedback.innerHTML = '<div class="feedback success">¡Excelente! Has ordenado correctamente todas las leyes de los gases.</div>';
    }
}

// Ejercicios mejorados
function checkExercise1() {
    const answer = parseFloat(document.getElementById('ex1-answer').value);
    const feedback = document.getElementById('ex1-feedback');
    const solutionBtn = document.getElementById('ex1-solution-btn');
    const correctAnswer = 0.985; // P = nRT/V = (0.1)(0.0821)(300)/2.5 = 0.985 atm
    
    if (Math.abs(answer - correctAnswer) < 0.01) {
        feedback.innerHTML = '<div class="feedback-correct"><i class="fas fa-check-circle"></i> ¡Correcto!</div>';
    } else {
        feedback.innerHTML = '<div class="feedback-incorrect"><i class="fas fa-times-circle"></i> Incorrecto.</div>';
    }
    
    // Mostrar botón de solución
    solutionBtn.classList.remove('hidden');
}

function checkExercise2() {
    const answer = parseFloat(document.getElementById('ex2-answer').value);
    const feedback = document.getElementById('ex2-feedback');
    const solutionBtn = document.getElementById('ex2-solution-btn');
    const correctAnswer = 30.6; // V₂ = V₁ × T₂/T₁ = 22.4 × 373/273 = 30.6 L
    
    if (Math.abs(answer - correctAnswer) < 0.2) {
        feedback.innerHTML = '<div class="feedback-correct"><i class="fas fa-check-circle"></i> ¡Correcto!</div>';
    } else {
        feedback.innerHTML = '<div class="feedback-incorrect"><i class="fas fa-times-circle"></i> Incorrecto.</div>';
    }
    
    // Mostrar botón de solución
    solutionBtn.classList.remove('hidden');
}

function checkExercise3() {
    const answer = parseFloat(document.getElementById('ex3-answer').value);
    const feedback = document.getElementById('ex3-feedback');
    const solutionBtn = document.getElementById('ex3-solution-btn');
    const correctAnswer = 0.409; // n = PV/RT = (2.0)(5.0)/(0.0821)(298) = 0.409 mol
    
    if (Math.abs(answer - correctAnswer) < 0.01) {
        feedback.innerHTML = '<div class="feedback-correct"><i class="fas fa-check-circle"></i> ¡Correcto!</div>';
    } else {
        feedback.innerHTML = '<div class="feedback-incorrect"><i class="fas fa-times-circle"></i> Incorrecto.</div>';
    }
    
    // Mostrar botón de solución
    solutionBtn.classList.remove('hidden');
}

function checkExercise5() {
    const volumeAnswer = parseFloat(document.getElementById('ex5-volume').value);
    const pressureAnswer = parseFloat(document.getElementById('ex5-pressure').value);
    const feedback = document.getElementById('ex5-feedback');
    const solutionBtn = document.getElementById('ex5-solution-btn');
    const correctVolume = 1.0; // L
    const correctPressure = 4.0; // atm
    
    let volumeCorrect = Math.abs(volumeAnswer - correctVolume) < 0.1;
    let pressureCorrect = Math.abs(pressureAnswer - correctPressure) < 0.1;
    
    if (volumeCorrect && pressureCorrect) {
        feedback.innerHTML = '<div class="feedback-correct"><i class="fas fa-check-circle"></i> ¡Correcto!</div>';
    } else {
        feedback.innerHTML = '<div class="feedback-incorrect"><i class="fas fa-times-circle"></i> Incorrecto.</div>';
    }
    
    // Mostrar botón de solución
    solutionBtn.classList.remove('hidden');
}

// Función para mostrar soluciones
function showSolution(exerciseId) {
    const solution = document.getElementById(`${exerciseId}-solution`);
    const solutionBtn = document.getElementById(`${exerciseId}-solution-btn`);
    
    if (solution.classList.contains('hidden')) {
        solution.classList.remove('hidden');
        solutionBtn.textContent = 'Ocultar Solución';
        
        // Agregar contenido de solución según el ejercicio
        switch(exerciseId) {
            case 'ex1':
                solution.innerHTML = `
                    <h4><i class="fas fa-lightbulb"></i> Solución Completa</h4>
                    <ol>
                        <li><strong>Identifica la ecuación:</strong> PV = nRT</li>
                        <li><strong>Despeja P:</strong> P = nRT/V</li>
                        <li><strong>Sustituye valores:</strong> P = (0.1)(0.0821)(300)/2.5</li>
                        <li><strong>Calcula:</strong> P = 2.463/2.5 = 0.985 atm</li>
                    </ol>
                    <p><strong>Respuesta:</strong> La presión es 0.985 atm</p>
                `;
                break;
            case 'ex2':
                solution.innerHTML = `
                    <h4><i class="fas fa-lightbulb"></i> Solución Completa</h4>
                    <ol>
                        <li><strong>Aplica la Ley de Charles:</strong> V₁/T₁ = V₂/T₂</li>
                        <li><strong>Despeja V₂:</strong> V₂ = V₁ × T₂/T₁</li>
                        <li><strong>Sustituye valores:</strong> V₂ = 22.4 × 373/273</li>
                        <li><strong>Calcula:</strong> V₂ = 22.4 × 1.366 = 30.6 L</li>
                    </ol>
                    <p><strong>Respuesta:</strong> El nuevo volumen es 30.6 L</p>
                `;
                break;
            case 'ex3':
                solution.innerHTML = `
                    <h4><i class="fas fa-lightbulb"></i> Solución Completa</h4>
                    <ol>
                        <li><strong>Identifica la ecuación:</strong> PV = nRT</li>
                        <li><strong>Despeja n:</strong> n = PV/RT</li>
                        <li><strong>Sustituye valores:</strong> n = (2.0)(5.0)/(0.0821)(298)</li>
                        <li><strong>Calcula:</strong> n = 10.0/24.47 = 0.409 mol</li>
                    </ol>
                    <p><strong>Respuesta:</strong> Hay 0.409 moles de gas</p>
                `;
                break;
            case 'ex5':
                solution.innerHTML = `
                    <h4><i class="fas fa-lightbulb"></i> Solución Completa</h4>
                    <ol>
                        <li><strong>Primer proceso (isotérmico):</strong> Usar Ley de Boyle</li>
                        <li><strong>P₁V₁ = P₂V₂:</strong> V₂ = P₁V₁/P₂ = (1.5)(2.0)/3.0 = 1.0 L</li>
                        <li><strong>Segundo proceso (isocórico):</strong> Usar Ley de Gay-Lussac</li>
                        <li><strong>P₂/T₂ = P₃/T₃:</strong> P₃ = P₂T₃/T₂ = (3.0)(400)/300 = 4.0 atm</li>
                    </ol>
                    <p><strong>Respuestas:</strong> Volumen final = 1.0 L, Presión final = 4.0 atm</p>
                `;
                break;
        }
    } else {
        solution.classList.add('hidden');
        solutionBtn.textContent = 'Ver Solución';
    }
}

// Sistema de evaluación (Quiz)
function initializeQuiz() {
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const submitBtn = document.getElementById('submit-btn');

    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', previousQuestion);
    submitBtn.addEventListener('click', submitQuiz);

    showQuestion(0);
}

function showQuestion(questionIndex) {
    const question = quizQuestions[questionIndex];
    const questionText = document.getElementById('question-text');
    const quizOptions = document.getElementById('quiz-options');
    const quizCounter = document.getElementById('quiz-counter');
    const progressFill = document.getElementById('quiz-progress');

    // Actualizar texto de la pregunta
    questionText.textContent = question.question;

    // Actualizar contador
    quizCounter.textContent = `Pregunta ${questionIndex + 1} de ${quizQuestions.length}`;

    // Actualizar barra de progreso
    const progress = ((questionIndex + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';

    // Crear opciones
    quizOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'quiz-option';
        optionElement.innerHTML = `
            <input type="radio" name="quiz-answer" value="${index}" id="option-${index}">
            <label for="option-${index}">${option}</label>
        `;
        
        // Marcar respuesta previa si existe
        if (quizAnswers[questionIndex] !== undefined) {
            if (quizAnswers[questionIndex] === index) {
                optionElement.querySelector('input').checked = true;
                optionElement.classList.add('selected');
            }
        }

        optionElement.addEventListener('click', function() {
            selectOption(questionIndex, index);
        });

        quizOptions.appendChild(optionElement);
    });

    // Actualizar botones
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');

    prevBtn.disabled = questionIndex === 0;
    
    if (questionIndex === quizQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function selectOption(questionIndex, optionIndex) {
    quizAnswers[questionIndex] = optionIndex;
    
    // Actualizar visualización
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(option => {
        option.classList.remove('selected');
        option.querySelector('input').checked = false;
    });
    
    options[optionIndex].classList.add('selected');
    options[optionIndex].querySelector('input').checked = true;
}

function nextQuestion() {
    if (currentQuizQuestion < quizQuestions.length - 1) {
        currentQuizQuestion++;
        showQuestion(currentQuizQuestion);
    }
}

function previousQuestion() {
    if (currentQuizQuestion > 0) {
        currentQuizQuestion--;
        showQuestion(currentQuizQuestion);
    }
}

function submitQuiz() {
    // Calcular puntuación
    let correctAnswers = 0;
    const results = [];

    quizQuestions.forEach((question, index) => {
        const userAnswer = quizAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        if (isCorrect) correctAnswers++;
        
        results.push({
            question: question.question,
            userAnswer: userAnswer !== undefined ? question.options[userAnswer] : 'Sin respuesta',
            correctAnswer: question.options[question.correct],
            isCorrect: isCorrect,
            explanation: question.explanation
        });
    });

    const score = Math.round((correctAnswers / quizQuestions.length) * 100);

    // Mostrar resultados
    showQuizResults(score, results);
}

function showQuizResults(score, results) {
    const quizContainer = document.querySelector('.quiz-container');
    const quizResults = document.getElementById('quiz-results');
    const finalScore = document.getElementById('final-score');
    const scoreMessage = document.getElementById('score-message');
    const detailedResults = document.getElementById('detailed-results');

    // Ocultar pregunta actual
    document.querySelector('.quiz-question').style.display = 'none';
    document.querySelector('.quiz-controls').style.display = 'none';

    // Mostrar resultados
    quizResults.style.display = 'block';
    finalScore.textContent = score;

    // Mensaje según puntuación
    if (score >= 80) {
        scoreMessage.textContent = '¡Excelente trabajo! Has dominado la ley de los gases ideales.';
        scoreMessage.style.color = '#10b981';
    } else if (score >= 60) {
        scoreMessage.textContent = 'Buen trabajo. Revisa los conceptos que necesitas reforzar.';
        scoreMessage.style.color = '#f59e0b';
    } else {
        scoreMessage.textContent = 'Necesitas repasar más. Te recomendamos revisar los conceptos fundamentales.';
        scoreMessage.style.color = '#ef4444';
    }

    // Resultados detallados
    detailedResults.innerHTML = '';
    results.forEach((result, index) => {
        const resultItem = document.createElement('div');
        resultItem.className = `result-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
        resultItem.innerHTML = `
            <h4>Pregunta ${index + 1}</h4>
            <p><strong>Pregunta:</strong> ${result.question}</p>
            <p><strong>Tu respuesta:</strong> ${result.userAnswer}</p>
            <p><strong>Respuesta correcta:</strong> ${result.correctAnswer}</p>
            <p><strong>Explicación:</strong> ${result.explanation}</p>
        `;
        detailedResults.appendChild(resultItem);
    });
}

function resetQuiz() {
    currentQuizQuestion = 0;
    quizAnswers = [];
    
    // Mostrar primera pregunta
    document.querySelector('.quiz-question').style.display = 'block';
    document.querySelector('.quiz-controls').style.display = 'flex';
    document.getElementById('quiz-results').style.display = 'none';
    
    showQuestion(0);
}

// Funciones de utilidad
function animateValue(element, start, end, duration) {
    const range = end - start;
    const current = start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;
        if (current == end) {
            clearInterval(timer);
        }
    }, stepTime);
}

// Efectos de scroll para navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

// Intersection Observer para animaciones
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.concept-card, .exercise-card, .info-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
