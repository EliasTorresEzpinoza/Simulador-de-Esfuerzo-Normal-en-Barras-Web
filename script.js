const UMBRAL_ROJO = 200;
const UMBRAL_AMARILLO = 150;

const sliderFuerza = document.getElementById('sliderFuerza');
const sliderDiametro = document.getElementById('sliderDiametro');
const valorFuerza = document.getElementById('valorFuerza');
const valorDiametro = document.getElementById('valorDiametro');
const btnCalcular = document.getElementById('btnCalcular');
const resultadoEsfuerzo = document.getElementById('resultadoEsfuerzo');
const semaforo = document.getElementById('semaforo');
const textoSemaforo = document.getElementById('textoSemaforo');

let grafico = null;

function formatearNumero(numero) {
    return numero.toLocaleString('es-ES');
}

function calcularEsfuerzo(fuerza, diametro) {
    const area = Math.PI * Math.pow(diametro, 2) / 4;
    const esfuerzo = fuerza / area;
    return Math.round(esfuerzo * 10000) / 10000;
}

function obtenerEtiquetaColor(esfuerzo) {
    if (esfuerzo >= UMBRAL_ROJO) {
        return 'ROJO';
    } else if (esfuerzo >= UMBRAL_AMARILLO) {
        return 'AMARILLO';
    } else {
        return 'VERDE';
    }
}

sliderFuerza.addEventListener('input', function() {
    valorFuerza.textContent = formatearNumero(parseInt(this.value)) + ' N';
});

sliderDiametro.addEventListener('input', function() {
    valorDiametro.textContent = this.value + ' mm';
});

function actualizarSemaforo(etiquetaColor) {
    semaforo.classList.remove('verde', 'amarillo', 'rojo', 'inactivo');
    
    switch(etiquetaColor.toUpperCase()) {
        case 'VERDE':
            semaforo.classList.add('verde');
            textoSemaforo.textContent = 'SEGURO';
            break;
        case 'AMARILLO':
            semaforo.classList.add('amarillo');
            textoSemaforo.textContent = 'PRECAUCIÓN';
            break;
        case 'ROJO':
            semaforo.classList.add('rojo');
            textoSemaforo.textContent = 'CRÍTICO';
            break;
        default:
            semaforo.classList.add('inactivo');
            textoSemaforo.textContent = '--';
    }
}

function actualizarGrafico(fuerzaActual, diametroActual, esfuerzoActual) {
    const ctx = document.getElementById('graficoEsfuerzo').getContext('2d');
    
    const diametros = [];
    const esfuerzos = [];
    const colores = [];
    
    for (let d = 5; d <= 100; d += 5) {
        diametros.push(d);
        
        const area = Math.PI * Math.pow(d, 2) / 4;
        const esfuerzo = fuerzaActual / area;
        esfuerzos.push(esfuerzo.toFixed(2));
        
        if (esfuerzo >= 200) {
            colores.push('rgba(255, 68, 68, 0.8)');
        } else if (esfuerzo >= 150) {
            colores.push('rgba(255, 221, 0, 0.8)');
        } else {
            colores.push('rgba(0, 255, 136, 0.8)');
        }
    }
    
    if (grafico) {
        grafico.destroy();
    }
    
    grafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: diametros.map(d => d + ' mm'),
            datasets: [{
                label: 'Esfuerzo (MPa)',
                data: esfuerzos,
                backgroundColor: colores,
                borderColor: colores.map(c => c.replace('0.8', '1')),
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'σ = ' + context.raw + ' MPa';
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Diámetro (mm)',
                        color: '#a0a0a0'
                    },
                    ticks: {
                        color: '#888'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Esfuerzo (MPa)',
                        color: '#a0a0a0'
                    },
                    ticks: {
                        color: '#888'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

function realizarCalculo() {
    const fuerza = parseInt(sliderFuerza.value);
    const diametro = parseInt(sliderDiametro.value);
    
    const esfuerzo = calcularEsfuerzo(fuerza, diametro);
    const etiquetaColor = obtenerEtiquetaColor(esfuerzo);
    
    resultadoEsfuerzo.textContent = esfuerzo.toFixed(2);
    actualizarSemaforo(etiquetaColor);
    actualizarGrafico(fuerza, diametro, esfuerzo);
}

btnCalcular.addEventListener('click', realizarCalculo);

document.addEventListener('DOMContentLoaded', function() {
    realizarCalculo();
});
