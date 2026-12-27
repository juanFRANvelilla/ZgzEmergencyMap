// Estilos de mapa para OpenLayers usando OSM (OpenStreetMap)
// OpenLayers no usa estilos de Google Maps, pero podemos configurar diferentes tiles

export const MAP_STYLES = {
  LIGHT: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  DARK: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
  LIGHT_CARTO: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
};

export type MapStyleType = 'LIGHT' | 'DARK';


