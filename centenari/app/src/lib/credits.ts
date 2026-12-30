import { l } from "./content";
type Row = { what: ReturnType<typeof l>; name: string; url?: string };
const M = "https://www.marriott.com/en-us/hotels/vlcay-grand-hotel-centenari-valencia-autograph-collection/";
export const SOURCES: Row[] = [
  { what: l("Número y tipos de habitación, servicios y contacto", "Room count and types, amenities and contact"), name: "Marriott, Grand Hotel Centenari", url: M + "rooms/" },
  { what: l("Consumo mínimo y horario de la azotea, cartas, platos y precios", "Rooftop minimum spend and hours, menus, dishes and prices"), name: "Soul of 1927", url: "https://soulof1927.com/the-rooftop/" },
  { what: l("Historia y arquitectos", "History and architects"), name: "Visit València", url: "https://www.visitvalencia.com/noticias/valencia-da-la-bienvenida-nuevos-espacios-unicos-de-lujo-diseno-y-sabor" },
  { what: l("Rehabilitación", "Restoration"), name: "ERRE Arquitectura", url: "https://errearquitectura.com/en/projects/grand-hotel-centenari-spain/" },
];
export const CREDITS: Row[] = [
  { what: l("Fotografías del hotel y del restaurante: derechos de sus titulares, usadas aquí solo como maqueta", "Hotel and restaurant photographs: rights held by their owners, used here as a mock-up only"), name: "Grand Hotel Centenari / Marriott International" },
  { what: l("Edificio de Telefónica", "Telefónica building"), name: "Valencian, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Edifici_Telefonica,_Val%C3%A9ncia_04.jpg" },
  { what: l("Cúpula del Mercado Central", "Central Market dome"), name: "Diego Delso, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Mercado_Central,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_116.JPG" },
  { what: l("Lonja de la Seda", "Silk Exchange"), name: "Diego Delso, CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Lonja_de_la_Seda,_Valencia,_Espa%C3%B1a,_2014-06-29,_DD_22.JPG" },
  { what: l("El Miguelete", "The Miguelete"), name: "Carlos Teixidor Cadenas, CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:El_Miguelete_o_Micalet,_torre_de_la_catedral_de_Valencia,_Espa%C3%B1a.JPG" },
  { what: l("L'Hemisfèric", "L'Hemisfèric"), name: "Diego Delso, CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:El_Hemisf%C3%A9rico,_Ciudad_de_las_Artes_y_las_Ciencias,_Valencia,_Espa%C3%B1a,_2014-06-29,_DD_60-62_HDR.JPG" },
  { what: l("Estació del Nord", "Estació del Nord"), name: "Diego Delso, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_del_Norte,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_122.JPG" },
  { what: l("Torres de Serranos", "Serranos Towers"), name: "Diego Delso, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Puerta_de_los_Serranos,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_86.JPG" },
  { what: l("Calles, edificios y rutas del mapa (licencia ODbL)", "Streets, buildings and routes on the map (ODbL licence)"), name: "OpenStreetMap, Overture Maps Foundation", url: "https://www.openstreetmap.org/copyright" },
];
