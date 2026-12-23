/* ÚNICO ARCHIVO QUE HAY QUE TOCAR PARA CONECTAR EL GOOGLE SHEETS
   Pegá entre las comillas el link completo de la planilla (o solo su ID).
   La planilla tiene que estar compartida como "Cualquier persona con el enlace: Lector".
   Si queda vacío, la página muestra el contenido de respaldo y funciona igual. */
window.EYES_CONFIG = {
  planilla: 'https://docs.google.com/spreadsheets/d/1S9cGiBUvUoa6nEqDzewetrzafdmosCxK/edit',

  // Contenido de respaldo: se usa si no hay planilla o si Google no responde.
  whatsapp: '+54 9 261 596-8886',
  mensaje: 'Hola Eyes Trading, quiero hacer una consulta.',
  // Video de la portada
  videos: [{ titulo: 'Rinieri trabaja en Mendoza', url: 'https://youtu.be/FlIkCXyCftc' }],
  // Modelos que se muestran en la portada
  destacadas: ['Bio-Dynamic', 'TRU', 'CPL Vision-1 Plus', 'CRF']
};
