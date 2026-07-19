// Base de datos de exploración planetaria
// Incluye el factor de gravedad relativa respecto a la Tierra (Tierra = 1)
const planetas = [
    { nombre: "Mercurio", tipo: "Terrestre", gravedadRelativa: 0.38 },
    { nombre: "Venus", tipo: "Terrestre", gravedadRelativa: 0.91 },
    { nombre: "Tierra", tipo: "Terrestre", gravedadRelativa: 1.00 },
    { nombre: "Marte", tipo: "Terrestre", gravedadRelativa: 0.38 },
    { nombre: "Júpiter", tipo: "Gigante Gaseoso", gravedadRelativa: 2.34 },
    { nombre: "Saturno", tipo: "Gigante Gaseoso", gravedadRelativa: 1.06 },
    { nombre: "Urano", tipo: "Gigante de Hielo", gravedadRelativa: 0.92 },
    { nombre: "Neptuno", tipo: "Gigante de Hielo", gravedadRelativa: 1.19 }
];

// Exportamos el arreglo para que pueda ser consumido por el archivo principal
module.exports = planetas;