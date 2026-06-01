const selectDimension = document.getElementById('id-select-ejemplo');
const btnCargar = document.getElementById('id-btn-cargar-ejemplo');
const btnPresentar = document.getElementById('id-btn-presentar-ejemplo');
const listadoEjemplo = document.getElementById('id-listado-ejemplo');

let zonas = [];
let envios = [];

// Datos base para cada dimensión que da el profe
const datosBase = {
    5: { zonas: ["Zona 1", "Zona 2", "Zona 3", "Zona 4", "Zona 5"], envios: [120, 95, 85, 140, 110] },
    6: { zonas: ["Zona 1", "Zona 2", "Zona 3", "Zona 4", "Zona 5", "Zona 6"], envios: [120, 95, 85, 140, 110, 90] },
    7: { zonas: ["Zona 1", "Zona 2", "Zona 3", "Zona 4", "Zona 5", "Zona 6", "Zona 7"], envios: [120, 95, 85, 140, 110, 90, 60] }
};

// Caso 1: Cargar Ejemplo - carga los datos según la dimensión
btnCargar.addEventListener('click', function (e) {
    let dimension = parseInt(selectDimension.value);

    zonas = datosBase[dimension].zonas;
    envios = datosBase[dimension].envios.slice(); // slice para copiar el array

    listadoEjemplo.value = 'Datos cargados para ' + dimension + ' zonas\n';
});

// Caso 2: Promedio directo sin función
btnPresentar.addEventListener('click', function () {
    if (envios.length === 0) {
        listadoEjemplo.value = 'Primero carga los datos con "Cargar Ejemplo"';
        return;
    }

    let textoResultado = `--- ANÁLISIS DE ENVÍOS POR ZONA ---\n\n`;

    let totalEnvios = 0;
    for (let i = 0; i < envios.length; i++) {
        totalEnvios += envios[i];
    }

    let dias = envios.length;
    let promedio = totalEnvios / dias;

    for (let i = 0; i < envios.length; i++) {
        let porcentaje = (envios[i] / totalEnvios) * 100;
        textoResultado += `${zonas[i]}: ${envios[i]} envíos = ${porcentaje.toFixed(2)}%\n`;
    }

    let zonasSobrePromedio = 0;
    let zonasCriticas = 0;

    for (let i = 0; i < envios.length; i++) {
        if (envios[i] > promedio) {
            zonasSobrePromedio++;
        }
        if (envios[i] < 100) {
            zonasCriticas++;
        }
    }

    textoResultado += `\n--- RESULTADOS ---\n`;
    textoResultado += `Total de envíos: ${totalEnvios}\n`;
    textoResultado += `Promedio por zona: ${promedio.toFixed(2)}\n`;
    textoResultado += `Zonas superiores al promedio: ${zonasSobrePromedio}\n`;
    textoResultado += `Zonas con servicio crítico <100: ${zonasCriticas}\n`;

    listadoEjemplo.value = textoResultado;
});