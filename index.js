// Importamos el módulo de datos
const planetas = require('./planetas');

// Configuración del Explorador
const ID_EXPLORADOR = "321078515";
const MASA_BASE_KG = 70; // Masa estándar de prueba en kilogramos

// Códigos ANSI para dar color a la consola sin necesidad de librerías externas
const colores = {
    cyan: '\x1b[36m',
    verde: '\x1b[32m',
    amarillo: '\x1b[33m',
    reset: '\x1b[0m'
};

console.log(`${colores.cyan}======================================================${colores.reset}`);
console.log(`${colores.verde}🚀 INICIANDO BITÁCORA DE EXPLORACIÓN ESPACIAL${colores.reset}`);
console.log(`${colores.amarillo}👨‍🚀 Explorador Autorizado - ID: ${ID_EXPLORADOR}${colores.reset}`);
console.log(`${colores.cyan}======================================================\n${colores.reset}`);

// Funcionalidad Adicional: Procesamiento de datos físicos
// Mapeamos el arreglo original para agregar una nueva propiedad calculada
const analisisFisico = planetas.map(planeta => {
    // Fórmula: Peso = Masa * Gravedad Relativa
    const pesoCalculado = (MASA_BASE_KG * planeta.gravedadRelativa).toFixed(2);
    
    return {
        Planeta: planeta.nombre,
        Clasificación: planeta.tipo,
        "Gravedad (G)": planeta.gravedadRelativa,
        [`Peso de un sujeto de ${MASA_BASE_KG}kg`]: `${pesoCalculado} kg`
    };
});

console.log(`Cargando análisis de gravedad para los sistemas planetarios...\n`);

// Mostramos los datos en una tabla perfectamente formateada
console.table(analisisFisico);

console.log(`\n${colores.verde}✅ Fin de la transmisión.${colores.reset}`);