/* Si una imagen todavía no está en la carpeta img/, se usa la del sitio de origen.
   Con descargar-imagenes.bat quedan todas en la carpeta y esto deja de hacer falta. */
document.documentElement.classList.add('js');
document.addEventListener('error', function (e) {
  var i = e.target;
  if (i.tagName !== 'IMG' || i.dataset.remota) return;
  var LC = {
    'FRG1GRE.jpg': 'FRG1GRE_w_huc78afde331f5c2018bfaadf3f46ecb68_115529', 'NA32M1G.jpg': 'NA32M1G_w_hu00eeb6c0b14ae01530aaec762ef62f9e_341520',
    'FR05PEL.jpg': 'FR05PEL_w_hu1e7baf8ae08033775af01c130b9bc5c8_88480', '34385LC.jpg': '34385LC_w_hu0a7f07b2ff1beb7034489e68be1ae91d_241141',
    'FR00BRA.jpg': 'FR00BRA_w_hu0bac3e40039adc7226c4ec90fd3ce218_96263', '87150LC.jpg': '87150LC_w_hu53064595e07c840c06bc249749e46cf1_162859'
  };
  var m = (i.getAttribute('src') || '').match(/^img\/(rinieri\/|lacruz\/)?([^/]+)$/);
  if (!m) return;
  i.dataset.remota = '1';
  if (m[1] === 'rinieri/') i.src = 'https://www.rinieri.com/configuratore/img_prodotti/' + m[2];
  else if (m[1] === 'lacruz/') { if (LC[m[2]]) i.src = 'https://www.lacruz.it/images/' + LC[m[2]] + '_250x250_resize_q90_box.jpg'; }
  else i.src = 'https://eyestrading.com.ar/wp-content/uploads/2022/10/' + m[2];
}, true);
