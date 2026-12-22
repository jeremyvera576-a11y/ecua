// ==================== DATOS DE LOS 15 LUGARES TURÍSTICOS ====================
const lugaresData = [
  {
    id: "quilotoa",
    nombre: "1. Laguna del Quilotoa",
    region: "Sierra • Cotopaxi",
    imagen: "imagenes/quilotoa.jpg",
    resumen: "Cráter volcánico con una laguna color turquesa única en los Andes.",
    descripcion: "A más de 3.914 metros sobre el nivel del mar, se encuentra una impresionante maravilla natural que parece sacada de otro planeta. Esta majestuosa caldera volcánica, llena de cristalinas aguas minerales, ofrece un espectáculo visual extraordinario: sus aguas cambian mágicamente de tonalidad con los rayos del sol, creando un paisaje de colores fascinantes que cautiva la mirada y deja sin aliento a todo visitante. ¡Un verdadero paraíso natural escondido entre las alturas de los Andes!",
    detalles: ["Ubicación: Pujilí, Cotopaxi", "Clima: Frío (6°C - 14°C)", "Entrada: adulto:$2.00 $1.50 niños  USD", "Actividades: Kayak, senderismo y mirador de cristal."]
  },
  {
    id: "banos",
    nombre: "2. Baños de Agua Santa",
    region: "Sierra • Tungurahua",
    imagen: "imagenes/baño.jpg",
    resumen: "La capital de la aventura, rodeada de cascadas y aguas termales.",
    descripcion: "Descubre un destino mágico rodeado de impresionantes cascadas, montañas y aguas termales. Vive la adrenalina de la Ruta de las Cascadas, maravíllate con el majestuoso Pailón del Diablo y disfruta de una experiencia inolvidable en el corazón de los Andes ecuatorianos.",
    detalles: ["Ubicación: Tungurahua", "Clima: Templado (18°C - 24°C)", "Entrada: Libre (atracciones desde $2 en feriado $3)", "Actividades: Termas, cascadas y deportes extremos."]
  },
  {
    id: "montanita",
    nombre: "3. Playa de Montañita",
    region: "Costa • Santa Elena",
    imagen: "imagenes/montañita.jpg",
    resumen: "Olas perfectas para el surf, gastronomía marina y ambiente vibrante.",
    descripcion: "Descubre la vibrante magia de Montañita, un paraíso tropical de playas doradas, olas impresionantes y atardeceres espectaculares. Vive la emoción del surf, disfruta de su ambiente lleno de energía y déjate conquistar por uno de los destinos costeros más fascinantes de Ecuador. ¡Sol, aventura y diversión te esperan junto al mar!",
    detalles: ["Ubicación: Santa Elena", "Clima: Cálido tropical (26°C - 31°C)", "Entrada: Libre", "Actividades: Surf, parapente y gastronomía costeña."]
  },
  {
    id: "galapagos",
    nombre: "4. Islas Galápagos",
    region: "Insular • Galápagos",
    imagen: "imagenes/galapagos.jpg",
    resumen: "Paraíso natural con tortugas gigantes, lobos marinos y playas únicas.",
    descripcion: "Descubre las fascinantes Islas Galápagos, un Patrimonio Natural de la Humanidad donde la naturaleza cobra vida. Sumérgete en aguas cristalinas, nada junto a tortugas gigantes marinas, lobos marinos y especies extraordinarias que no encontrarás en ningún otro rincón del planeta. ¡Una aventura inolvidable en uno de los tesoros naturales más maravillosos del mundo!",
    detalles: ["Ubicación: Océano Pacífico", "Clima: Subtropical (23°C - 29°C)", "Ingreso Parque: $30 Nacionales / $200 Extranjeros", "Actividades: Buceo, snorkel y avistamiento de fauna."]
  },
  {
    id: "cotopaxi",
    nombre: "5. Volcán Cotopaxi",
    region: "Sierra • Cotopaxi",
    imagen: "imagenes/cotopaxi.jpg",
    resumen: "Majestuoso volcán nevado de 5.897 m rodeado de páramo andino.",
    descripcion: "Atrévete a descubrir la majestuosidad del imponente Volcán Cotopaxi! Considerado uno de los volcanes activos más altos del planeta, este gigante de los Andes te espera con paisajes nevados, impresionantes páramos y aventuras inolvidables. Explora la hermosa Laguna de Limpiopungo, conquista las alturas hasta el Refugio José Rivas y disfruta de emocionantes rutas de ciclismo de montaña",
    detalles: ["Ubicación: Parque Nacional Cotopaxi", "Clima: Frío de páramo (0°C - 12°C)", "Entrada: Gratuita con registro", "Actividades: Ascenso al Refugio José Rivas y Laguna Limpiopungo."]
  },
  {
    id: "cajas",
    nombre: "6. Parque Nacional Cajas",
    region: "Sierra • Azuay",
    imagen: "imagenes/cajas.jpg",
    resumen: "Más de 230 lagunas glaciares y bosques de árboles de papel.",
    descripcion: "Un santuario natural a pocos minutos de Cuenca, perfecto para el trekking y la pesca deportiva.",
    detalles: ["Ubicación: Cuenca, Azuay", "Clima: Frío húmedo (4°C - 12°C)", "Entrada: Gratuita", "Actividades: Senderismo por laguna Toreadora y observación de aves."]
  },
  {
    id: "mindo",
    nombre: "7. Ciudad de Mindo",
    region: "Sierra • Pichincha",
    imagen: "imagenes/mindo.jpg",
    resumen: "Santuario de colibríes, mariposarios, cascadas y tour del chocolate.",
    descripcion: "A solo 2 horas de Quito, Mindo ofrece biodiversidad exuberante en medio del bosque húmedo.",
    detalles: ["Ubicación: San Miguel de los Bancos", "Clima: Templado húmedo (17°C - 24°C)", "Entrada: Desde $5 por reserva", "Actividades: Tarabita, mariposario y cata de cacao."]
  },
  {
    id: "cuicocha",
    nombre: "8. Laguna de Cuicocha",
    region: "Sierra • Imbabura",
    imagen: "imagenes/laguna de Cuicocha.jpg",
    resumen: "Laguna cratérica con dos islotes en las faldas del volcán Cotacachi.",
    descripcion: "Conocida como la 'Laguna de los Dioses', ofrece paseos en lancha alrededor de sus islas volcánicas.",
    detalles: ["Ubicación: Cotacachi, Imbabura", "Clima: Fresco (10°C - 18°C)", "Paseo en lancha: $4.00 USD", "Actividades: Navegación y caminata de 14 km."]
  },
  {
    id: "frailes",
    nombre: "9. Playa Los Frailes",
    region: "Costa • Manabí",
    imagen: "imagenes/frailes.jpg",
    resumen: "Considerada la playa más limpia y virgen del Ecuador continental.",
    descripcion: "Ubicada dentro del Parque Nacional Machalilla, rodeada de acantilados y bosque seco tropical.",
    detalles: ["Ubicación: Puerto López, Manabí", "Clima: Cálido seco (25°C - 30°C)", "Entrada: Gratuita (hasta las 16h00)", "Actividades: Natación, mirador y snorkel."]
  },
  {
    id: "cuyabeno",
    nombre: "10. Reserva Cuyabeno",
    region: "Amazonía • Sucumbíos",
    imagen: "imagenes/cuyabeno.jpg",
    resumen: "Selva amazónica inundada con delfines rosados y atardeceres mágicos.",
    descripcion: "Navega en canoa por la Laguna Grande mientras observas monos, guacamayos y anacondas en su hábitat.",
    detalles: ["Ubicación: Sucumbíos", "Clima: Tropical húmedo (24°C - 32°C)", "Tours: Paquetes desde 3 días / 2 noches", "Actividades: Avistamiento de delfines y caminatas nocturnas."]
  },
  {
    id: "mitad-mundo",
    nombre: "11. Ciudad Mitad del Mundo",
    region: "Sierra • Pichincha",
    imagen: "imagenes/mitad del mundo.jpg",
    resumen: "Párate con un pie en cada hemisferio sobre la línea ecuatorial.",
    descripcion: "Complejo turístico y cultural con el monumento ecuatorial, museos interactivos y gastronomía típica.",
    detalles: ["Ubicación: San Antonio de Pichincha, Quito", "Clima: Templado (14°C - 21°C)", "Entrada: $5.00 USD", "Actividades: Experimentos físicos en la latitud 0°."]
  },
  {
    id: "ingapirca",
    nombre: "12. Complejo Ingapirca",
    region: "Sierra • Cañar",
    imagen: "imagenes/ingapirca.jpg",
    resumen: "El sitio arqueológico inca y cañari más importante del Ecuador.",
    descripcion: "Destaca por su Templo del Sol de forma elíptica construido con piedras talladas con precisión milimétrica.",
    detalles: ["Ubicación: Provincia del Cañar", "Clima: Frío andino (8°C - 16°C)", "Entrada: $2.00 Nacionales / $6.00 Extranjeros", "Actividades: Recorrido guiado y avistamiento de llamas."]
  },
  {
    id: "papallacta",
    nombre: "13. Termas de Papallacta",
    region: "Sierra • Napo",
    imagen: "imagenes/Termas de Papallacta.jpg",
    resumen: "Aguas termales medicinales rodeadas de montañas y neblina.",
    descripcion: "El lugar perfecto para relajarse en piscinas calientes naturales con vista al volcán Antisana.",
    detalles: ["Ubicación: Vía Quito - Baeza, Napo", "Clima: Frío de montaña (7°C - 14°C)", "Entrada Balneario: Desde $10.50 USD", "Actividades: Spa termal y sendero ecológico."]
  },
  {
    id: "chimborazo",
    nombre: "14. Volcán Chimborazo",
    region: "Sierra • Chimborazo",
    imagen: "imagenes/chimborazo.jpg",
    resumen: "El punto más cercano al Sol medido desde el centro de la Tierra.",
    descripcion: "Con 6.263 metros de altura, es la montaña más alta del Ecuador, hogar de cientos de vicuñas.",
    detalles: ["Ubicación: Riobamba, Chimborazo", "Clima: Glacial (-2°C - 10°C)", "Entrada: Gratuita", "Actividades: Caminata a la Laguna Condor Cocha (5.100 m)."]
  },
  {
    id: "misahualli",
    nombre: "15. Puerto Misahuallí",
    region: "Amazonía • Napo",
    imagen: "imagenes/misahualli.jpg",
    resumen: "Playa de río en plena selva con monos capuchinos en libertad.",
    descripcion: "Balneario fluvial amazónico ideal para navegar por el río Napo y compartir con comunidades kichwas.",
    detalles: ["Ubicación: Tena, Napo", "Clima: Cálido húmedo (23°C - 30°C)", "Entrada: Libre", "Actividades: Paseo en canoa, danza ancestral y playa de río."]
  }
];

// ==================== DATOS DE LOS 15 JUEGOS DE ATRACCIÓN ====================
const atraccionesData = [
  {
    id: "columpio-fin-mundo",
    nombre: "1. Columpio del Fin del Mundo",
    categoria: "Adrenalina • Baños",
    imagen: "imagenes/fin del mundo.jpg",
    resumen: "Balancéate sobre un abismo de 2.600 metros con vista al volcán Tungurahua.",
    descripcion: "Ubicado en La Casa del Árbol, es la atracción fotográfica y de vértigo más famosa del Ecuador.",
    detalles: ["Precio: $2.00 USD", "Ubicación: Runtún, Baños", "Edad mínima: 6 años", "Incluye: Arnés de seguridad."]
  },
  {
    id: "canopy-extremo",
    nombre: "2. Canopy de 2.000 Metros",
    categoria: "Vuelo • Baños / Mindo",
    imagen: "imagenes/canopy.jpg",
    resumen: "Vuela boca abajo estilo 'Superman' cruzando cañones y cascadas.",
    descripcion: "Deslízate por cables de acero a más de 60 km/h sobre ríos cristalinos y copas de árboles.",
    detalles: ["Precio: $20.00 USD", "Duración: 45 minutos", "Equipo: Casco, polea doble y guantes incluidos."]
  },
  {
    id: "puenting-san-francisco",
    nombre: "3. Salto de Puenting",
    categoria: "Salto al Vacío • Baños",
    imagen: "imagenes/puenting.jpg",
    resumen: "Salta desde un puente de 100 metros de altura asegurado con cuerdas dinámicas.",
    descripcion: "Una descarga pura de adrenalina balanceándote como un péndulo gigante sobre el río Pastaza.",
    detalles: ["Precio: $25.00 USD", "Altura: 100 metros", "Requisito: Peso entre 40 kg y 110 kg."]
  },
  {
    id: "rafting-pastaza",
    nombre: "4. Rafting en Rápidos Nivel IV",
    categoria: "Agua • Río Pastaza / Tena",
    imagen: "imagenes/rafting.jpg",
    resumen: "Navega en balsa inflable enfrentando olas gigantes y corrientes rápidas.",
    descripcion: "Trabajo en equipo y emoción extrema guiados por instructores certificados en aguas bravas.",
    detalles: ["Precio: $35.00 USD", "Duración: Medio día (incluye almuerzo)", "Incluye: Traje de neopreno, chaleco y fotos."]
  },
  {
    id: "montana-rusa-vulqano",
    nombre: "5. Montaña Rusa 'El Condorazo'",
    categoria: "Parque Mecánico • Quito",
    imagen: "imagenes/vulcano.jpg",
    resumen: "Giros invertidos y caídas a toda velocidad en las faldas del Pichincha.",
    descripcion: "La atracción mecánica estrella para los amantes de la velocidad y las alturas en la capital.",
    detalles: ["Precio: $15.00 USD (Pasaporte ilimitado)", "Ubicación: Vulqano Park, Quito", "Estatura mínima: 1.30 m."]
  },
  {
    id: "tarabita-manto-novia",
    nombre: "6. Tarabita sobre Cascadas",
    categoria: "Teleférico • Baños",
    imagen: "imagenes/tarabita.jpg",
    resumen: "Cruza en canastilla aérea a 150 metros de altura frente a la cascada.",
    descripcion: "Disfruta de una vista panorámica de 360 grados sobre el cañón del río Pastaza sin esfuerzo.",
    detalles: ["Precio: $3.00 USD ida y vuelta", "Capacidad: 6 personas por viaje", "Apto para toda la familia."]
  },
  {
    id: "parapente-costa",
    nombre: "7. Vuelo en Parapente",
    categoria: "Aire • Crucita / San Pedro",
    imagen: "imagenes/parapente.jpg",
    resumen: "Vuela como un ave sobre los acantilados y playas del Océano Pacífico.",
    descripcion: "Vuelo tándem acompañado de un piloto profesional aprovechando las corrientes térmicas del mar.",
    detalles: ["Precio: $45.00 USD", "Duración: 15 a 20 minutos en el aire", "Incluye: Video GoPro HD."]
  },
  {
    id: "canyoning-cascadas",
    nombre: "8. Canyoning (Descenso de Cascadas)",
    categoria: "Extremo • Río Blanco",
    imagen: "imagenes/canyoning.jpg",
    resumen: "Desciende por cuerdas en medio de caídas de agua cristalina.",
    descripcion: "Combina senderismo en cañones, saltos a pozas naturales y rappel vertical por cascadas de hasta 40 m.",
    detalles: ["Precio: $30.00 USD", "Duración: 3 horas", "Incluye: Traje térmico completo y calzado especial."]
  },
  {
    id: "rueda-moscovita-la-perla",
    nombre: "9. Rueda Moscovita 'La Perla'",
    categoria: "Mirador • Guayaquil",
    imagen: "imagenes/la perla.jpg",
    resumen: "La rueda gigante más alta de Sudamérica con 57 metros de altura.",
    descripcion: "Ubicada en el Malecón 2000, ofrece cabinas climatizadas con vista al río Guayas y toda la ciudad.",
    detalles: ["Precio: $5.00 USD", "Ubicación: Malecón 2000, Guayaquil", "Duración: 12 minutos por vuelta."]
  },
  {
    id: "cuadrones-volcan",
    nombre: "10. Ruta en Cuadrones (ATV)",
    categoria: "Motor • Cotopaxi / Baños",
    imagen: "imagenes/cuadrones.jpg",
    resumen: "Conduce tu propio cuadrón 4x4 por senderos de montaña, lodo y miradores.",
    descripcion: "Recorrido todoterreno lleno de emoción cruzando bosques y caminos rurales.",
    detalles: ["Precio: $25.00 USD por hora", "Requisito: Mayor de 16 años para conducir", "Incluye: Casco y guía."]
  },
  {
    id: "esfera-humana-zorbing",
    nombre: "11. Esfera Humana (Zorbing)",
    categoria: "Diversión • Patate / Baños",
    imagen: "imagenes/esfera.jpg",
    resumen: "Rueda cuesta abajo dentro de una esfera inflable gigante transparente.",
    descripcion: "Una atracción súper divertida para reír sin parar mientras das vueltas en una pista de césped.",
    detalles: ["Precio: $8.00 USD", "Capacidad: 1 o 2 personas", "Apto desde los 8 años."]
  },
  {
    id: "puente-cristal",
    nombre: "12. Mirador Puente de Cristal",
    categoria: "Alturas • Tungurahua",
    imagen: "imagenes/cristal.jpg",
    resumen: "Camina sobre una plataforma de vidrio suspendida a 200 metros sobre el valle.",
    descripcion: "Pon a prueba tu vértigo mirando directamente hacia el vacío bajo tus pies.",
    detalles: ["Precio: $4.00 USD", "Incluye: Cobertores de calzado y sesión de fotos."]
  },
  {
    id: "parque-acuatico-toboganes",
    nombre: "13. Megatoboganes Acuáticos",
    categoria: "Agua • Santo Domingo / Costa",
    imagen: "imagenes/el pulpo.jpg",
    resumen: "Piscinas de olas y toboganes kamikaze de más de 20 metros de altura.",
    descripcion: "Diversión refrescante para toda la familia con áreas infantiles y deslizadores extremos.",
    detalles: ["Precio: $10.00 USD Adultos / $6.00 Niños", "Horario: 09h00 a 17h00."]
  },
  {
    id: "karting-pista",
    nombre: "14. Pista de Karting Profesional",
    categoria: "Carreras • Quito / Cuenca",
    imagen: "imagenes/torneo.jpg",
    resumen: "Compite con tus amigos en karts de alta velocidad con cronometraje digital.",
    descripcion: "Circuito asfaltado con curvas cerradas y rectas para sentirte como un piloto de Fórmula 1.",
    detalles: ["Precio: $15.00 USD (15 vueltas)", "Incluye: Casco integral y traje de piloto."]
  },
  {
    id: "ciclismo-chimborazo",
    nombre: "15. Descenso en Bicicleta Downhill",
    categoria: "Ciclismo • Chimborazo",
    imagen: "imagenes/ciclismo.jpg",
    resumen: "Baja desde los 4.800 metros del Chimborazo hasta el valle en bicicleta.",
    descripcion: "Más de 30 kilómetros de descenso continuo rodeado de vicuñas y paisajes volcánicos.",
    detalles: ["Precio: $35.00 USD", "Incluye: Bicicleta de doble suspensión, casco y transporte de apoyo."]
  }
];

// ==================== CARGA AUTOMÁTICA DE TARJETAS ====================
function renderizarContenido() {
  // 1. Cargar 5 destacados en Inicio
  const gridDestacados = document.getElementById('grid-destacados');
  gridDestacados.innerHTML = lugaresData.slice(0, 5).map(lugar => crearTarjetaHTML(lugar, 'lugar')).join('');

  // 2. Cargar los 15 lugares en la pestaña Lugares
  const gridTodosLugares = document.getElementById('grid-todos-lugares');
  gridTodosLugares.innerHTML = lugaresData.map(lugar => crearTarjetaHTML(lugar, 'lugar')).join('');

  // 3. Cargar las 15 atracciones en la pestaña Atracciones
  const gridAtracciones = document.getElementById('grid-todas-atracciones');
  gridAtracciones.innerHTML = atraccionesData.map(juego => crearTarjetaHTML(juego, 'juego')).join('');

  // 4. Cargar Galería combinada
  const gridGaleria = document.getElementById('grid-galeria-completa');
  const fotosCombinadas = [...lugaresData.slice(0, 6), ...atraccionesData.slice(0, 6)];
  gridGaleria.innerHTML = fotosCombinadas.map(item => `
    <div class="foto-item" onclick="abrirModal('${item.id}', '${item.region ? 'lugar' : 'juego'}')" style="cursor:pointer;">
      <img src="${item.imagen}" alt="${item.nombre}">
      <div class="foto-overlay">${item.nombre}</div>
    </div>
  `).join('');
}

function crearTarjetaHTML(item, tipo) {
  const etiqueta = tipo === 'lugar' ? item.region : item.categoria;
  const claseTag = tipo === 'lugar' ? 'tag-lugar' : 'tag-juego';
  const textoBoton = tipo === 'lugar' ? 'Ver información' : 'Ver detalles del juego';

  return `
    <div class="card">
      <div>
        <img src="${item.imagen}" alt="${item.nombre}">
        <span class="card-tag ${claseTag}">${etiqueta}</span>
        <h3>${item.nombre}</h3>
        <p>${item.resumen}</p>
      </div>
      <button class="btn-card" onclick="abrirModal('${item.id}', '${tipo}')">${textoBoton}</button>
    </div>
  `;
}

// ==================== NAVEGACIÓN ENTRE PÁGINAS (SPA) ====================
function cambiarVista(nombreVista, elementoMenu = null) {
  document.querySelectorAll('.vista').forEach(v => v.classList.remove('activa'));
  const vistaDestino = document.getElementById('vista-' + nombreVista);
  if (vistaDestino) vistaDestino.classList.add('activa');

  document.querySelectorAll('.navbar nav a').forEach(a => a.classList.remove('activo'));
  if (elementoMenu) elementoMenu.classList.add('activo');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== VENTANA MODAL CON TODA LA INFORMACIÓN ====================
function abrirModal(id, tipo) {
  const listaDatos = tipo === 'lugar' ? lugaresData : atraccionesData;
  const item = listaDatos.find(x => x.id === id);
  if (!item) return;

  document.getElementById('modal-img').src = item.imagen;
  document.getElementById('modal-categoria').textContent = tipo === 'lugar' ? item.region : item.categoria;
  document.getElementById('modal-titulo').textContent = item.nombre;
  document.getElementById('modal-desc').textContent = item.descripcion;

  const ul = document.getElementById('modal-lista');
  ul.innerHTML = item.detalles.map(d => `<li>${d}</li>`).join('');

  document.getElementById('modal-info').classList.remove('oculto');
}

function cerrarModal(event) {
  if (!event || event.target.id === 'modal-info' || event.target.classList.contains('modal-cerrar-x') || event.target.classList.contains('btn-cerrar')) {
    document.getElementById('modal-info').classList.add('oculto');
  }
}

function irAReservar() {
  cerrarModal();
  cambiarVista('registro');
}

// ==================== FORMULARIOS ====================
document.getElementById('registroForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = document.getElementById('reg-nombre').value;
  alert(`¡Registro exitoso, ${nombre}! Ya puedes reservar cualquiera de los 15 destinos o 15 atracciones.`);
  this.reset();
  cambiarVista('inicio');
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('login-usuario').value;
  alert(`¡Bienvenido de nuevo, ${usuario}!`);
  this.reset();
  cambiarVista('inicio');
});

// Inicializar toda la página al cargar
renderizarContenido();