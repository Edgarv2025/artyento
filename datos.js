// Datos configurables para Artes y Entretenimiento
// Sin precios ni urgencia - Solo datos confirmados

const montajesData = [
  {
    id: "esencial",
    nombre: "Montaje Esencial",
    enfoque: "Eventos sociales y celebraciones íntimas",
    descripcion: "Sonido profesional claro y cobertura lumínica sincronizada para espacios medianos.",
    incluye: [
      "Sistema de sonido profesional de 2 vías",
      "Estructura de iluminación tipo T",
      "2 cabezas robóticas móviles",
      "Efectos láser sincronizados",
      "Iluminación perimetral LED",
      "Cabina de DJ iluminada",
      "DJ crossover profesional con mezclas en vivo"
    ]
  },
  {
    id: "avanzado",
    nombre: "Montaje Avanzado",
    enfoque: "Bodas, quinces y salones amplios",
    descripcion: "Mayor potencia acústica, estructura truss e iluminación robótica de mayor alcance.",
    incluye: [
      "Sistema de sonido profesional de alta potencia",
      "Estructura truss para elevación de luminarias",
      "4 cabezas robóticas móviles",
      "Efectos láser y luces ambientales sincronizadas",
      "Iluminación arquitectónica para muros",
      "Cabina de DJ retroiluminada",
      "DJ profesional crossover con protocolo"
    ]
  },
  {
    id: "gran-formato",
    nombre: "Montaje Gran Formato con Pistas LED",
    enfoque: "Grandes recepciones, haciendas y galas",
    descripcion: "Impacto visual con pista de baile pixel y sonido de refuerzo con subwoofers.",
    incluye: [
      "Sistema de sonido profesional con refuerzo de subwoofers",
      "Pista de baile LED pixel interactiva",
      "Tótems LED verticales de iluminación",
      "Cabina de DJ con pantalla LED para visuales",
      "Batería de cabezas robóticas de alta intensidad",
      "Iluminación decorativa perimetral",
      "DJ crossover y soporte técnico en el sitio"
    ]
  }
];

// Solo reseñas reales confirmadas de clientes
const testimoniosData = [
  {
    nombre: "Pedro Florián",
    cargo: "Chef",
    tipoEvento: "Reunión familiar",
    comentario: "Edgar, nos encantó demasiado: la música perfecta, el sonido excelente, muy buen DJ y muy buena atención. Muy agradecido.",
    ubicacion: "Bogotá"
  },
  {
    nombre: "Patricia Amaya",
    cargo: "Cliente particular",
    tipoEvento: "Cumpleaños",
    comentario: "Excelente servicio. La música fue exactamente la que esperábamos, como si supieran de antemano lo que nos gusta. Un recuerdo perfecto.",
    ubicacion: "Bogotá"
  }
];

const serviciosData = [
  {
    id: "dj-animador",
    nombre: "SERVICIO DJ ANIMADOR",
    precio: "$350.000",
    elementos: ["PC", "Controlador"],
    independiente: true
  },
  {
    id: "video-beam-telon",
    nombre: "VIDEO BEAM Y TELÓN",
    precio: "$150.000",
    elementos: []
  },
  {
    id: "bola-espejos",
    nombre: "BOLA DE ESPEJOS ESTILO AÑOS 80",
    precio: "$150.000",
    elementos: []
  },
  {
    id: "pantallas-led",
    nombre: "PANTALLAS LED",
    precio: "Desde $2.200.000",
    elementos: [],
    cotizacion_personalizada: true
  },
  {
    id: "pista-led",
    nombre: "PISTA LED",
    precio: "Desde $1.400.000",
    elementos: [],
    cotizacion_personalizada: true
  }
];
