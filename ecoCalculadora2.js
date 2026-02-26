/**
 * MÓDULO EcoCalculadora - Compatible con Node.js y navegador
 */

const ecoCalculadora2 = {

    sumar: (a, b) => Number(a) + Number(b),

    restar: (a, b) => Number(a) - Number(b),

    multiplicar: (a, b) => Number(a) * Number(b),

    dividir: (a, b) => Number(a) / Number(b),
    

    calcularPorcentaje: (a, b) => (Number(a) * Number(b)) / 100,

    potenciar: (a, b) => Math.pow(a, b),

    saludar: (nombre) => "🍑Hola " + (nombre || "Visitante") + ", hoy reciclaras codigo y cuidaras el planeta"

};

//Exportar para Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ecoCalculadora2 };
}