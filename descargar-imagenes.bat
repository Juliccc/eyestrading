@echo off
rem Descarga todas las imagenes de la web a la carpeta img. Doble clic una sola vez.
cd /d "%~dp0img"
if not exist rinieri mkdir rinieri
if not exist lacruz mkdir lacruz
curl.exe -f -L -s -S -o "bg-logo.png" "https://eyestrading.com.ar/wp-content/uploads/2022/10/bg-logo.png" && echo OK bg-logo.png || echo ERROR bg-logo.png
curl.exe -f -L -s -S -o "imagen-fondo.jpg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/imagen-fondo.jpg" && echo OK imagen-fondo.jpg || echo ERROR imagen-fondo.jpg
curl.exe -f -L -s -S -o "ico-agroeyes.png" "https://eyestrading.com.ar/wp-content/uploads/2022/10/ico-agroeyes.png" && echo OK ico-agroeyes.png || echo ERROR ico-agroeyes.png
curl.exe -f -L -s -S -o "ico-wineeyes.png" "https://eyestrading.com.ar/wp-content/uploads/2022/10/ico-wineeyes.png" && echo OK ico-wineeyes.png || echo ERROR ico-wineeyes.png
curl.exe -f -L -s -S -o "ico-energyeyes.png" "https://eyestrading.com.ar/wp-content/uploads/2022/10/ico-energyeyes.png" && echo OK ico-energyeyes.png || echo ERROR ico-energyeyes.png
curl.exe -f -L -s -S -o "ico-ecoeyes-verde.png" "https://eyestrading.com.ar/wp-content/uploads/2022/10/ico-ecoeyes-verde.png" && echo OK ico-ecoeyes-verde.png || echo ERROR ico-ecoeyes-verde.png
curl.exe -f -L -s -S -o "cinta-riego.jpeg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/cinta-riego.jpeg" && echo OK cinta-riego.jpeg || echo ERROR cinta-riego.jpeg
curl.exe -f -L -s -S -o "accesorio-cintas.jpeg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/accesorio-cintas.jpeg" && echo OK accesorio-cintas.jpeg || echo ERROR accesorio-cintas.jpeg
curl.exe -f -L -s -S -o "Sembradora3.jpeg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/Sembradora3.jpeg" && echo OK Sembradora3.jpeg || echo ERROR Sembradora3.jpeg
curl.exe -f -L -s -S -o "lacruz.jpg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/lacruz.jpg" && echo OK lacruz.jpg || echo ERROR lacruz.jpg
curl.exe -f -L -s -S -o "rinieri.jpg" "https://eyestrading.com.ar/wp-content/uploads/2022/10/rinieri.jpg" && echo OK rinieri.jpg || echo ERROR rinieri.jpg
curl.exe -f -L -s -S -o "rinieri\6CPLV104NA.jpg" "https://www.rinieri.com/configuratore/img_prodotti/6CPLV104NA.jpg" && echo OK rinieri\6CPLV104NA.jpg || echo ERROR rinieri\6CPLV104NA.jpg
curl.exe -f -L -s -S -o "rinieri\BRV.jpg" "https://www.rinieri.com/configuratore/img_prodotti/BRV.jpg" && echo OK rinieri\BRV.jpg || echo ERROR rinieri\BRV.jpg
curl.exe -f -L -s -S -o "rinieri\Bio-dynamic_duo.png" "https://www.rinieri.com/configuratore/img_prodotti/Bio-dynamic_duo.png" && echo OK rinieri\Bio-dynamic_duo.png || echo ERROR rinieri\Bio-dynamic_duo.png
curl.exe -f -L -s -S -o "rinieri\CRF-verticale.jpg" "https://www.rinieri.com/configuratore/img_prodotti/CRF-verticale.jpg" && echo OK rinieri\CRF-verticale.jpg || echo ERROR rinieri\CRF-verticale.jpg
curl.exe -f -L -s -S -o "rinieri\DRF-girevole_22.jpg" "https://www.rinieri.com/configuratore/img_prodotti/DRF-girevole_22.jpg" && echo OK rinieri\DRF-girevole_22.jpg || echo ERROR rinieri\DRF-girevole_22.jpg
curl.exe -f -L -s -S -o "rinieri\SVC_2024.jpg" "https://www.rinieri.com/configuratore/img_prodotti/SVC_2024.jpg" && echo OK rinieri\SVC_2024.jpg || echo ERROR rinieri\SVC_2024.jpg
curl.exe -f -L -s -S -o "rinieri\TURBO-EVO-SINGOLO.jpg" "https://www.rinieri.com/configuratore/img_prodotti/TURBO-EVO-SINGOLO.jpg" && echo OK rinieri\TURBO-EVO-SINGOLO.jpg || echo ERROR rinieri\TURBO-EVO-SINGOLO.jpg
curl.exe -f -L -s -S -o "rinieri\bio-dynamic_singolo.jpg" "https://www.rinieri.com/configuratore/img_prodotti/bio-dynamic_singolo.jpg" && echo OK rinieri\bio-dynamic_singolo.jpg || echo ERROR rinieri\bio-dynamic_singolo.jpg
curl.exe -f -L -s -S -o "rinieri\cimatrice_crl_vision1_barra.jpg" "https://www.rinieri.com/configuratore/img_prodotti/cimatrice_crl_vision1_barra.jpg" && echo OK rinieri\cimatrice_crl_vision1_barra.jpg || echo ERROR rinieri\cimatrice_crl_vision1_barra.jpg
curl.exe -f -L -s -S -o "rinieri\cimatrice_crl_vision_bilama.jpg" "https://www.rinieri.com/configuratore/img_prodotti/cimatrice_crl_vision_bilama.jpg" && echo OK rinieri\cimatrice_crl_vision_bilama.jpg || echo ERROR rinieri\cimatrice_crl_vision_bilama.jpg
curl.exe -f -L -s -S -o "rinieri\cm-con-molle.jpg" "https://www.rinieri.com/configuratore/img_prodotti/cm-con-molle.jpg" && echo OK rinieri\cm-con-molle.jpg || echo ERROR rinieri\cm-con-molle.jpg
curl.exe -f -L -s -S -o "rinieri\crf-florix.jpg" "https://www.rinieri.com/configuratore/img_prodotti/crf-florix.jpg" && echo OK rinieri\crf-florix.jpg || echo ERROR rinieri\crf-florix.jpg
curl.exe -f -L -s -S -o "rinieri\el.jpg" "https://www.rinieri.com/configuratore/img_prodotti/el.jpg" && echo OK rinieri\el.jpg || echo ERROR rinieri\el.jpg
curl.exe -f -L -s -S -o "rinieri\frm.jpg" "https://www.rinieri.com/configuratore/img_prodotti/frm.jpg" && echo OK rinieri\frm.jpg || echo ERROR rinieri\frm.jpg
curl.exe -f -L -s -S -o "rinieri\fs-fresatrice-automatica.jpg" "https://www.rinieri.com/configuratore/img_prodotti/fs-fresatrice-automatica.jpg" && echo OK rinieri\fs-fresatrice-automatica.jpg || echo ERROR rinieri\fs-fresatrice-automatica.jpg
curl.exe -f -L -s -S -o "rinieri\trf.jpg" "https://www.rinieri.com/configuratore/img_prodotti/trf.jpg" && echo OK rinieri\trf.jpg || echo ERROR rinieri\trf.jpg
curl.exe -f -L -s -S -o "rinieri\trp.jpg" "https://www.rinieri.com/configuratore/img_prodotti/trp.jpg" && echo OK rinieri\trp.jpg || echo ERROR rinieri\trp.jpg
curl.exe -f -L -s -S -o "rinieri\tru.jpg" "https://www.rinieri.com/configuratore/img_prodotti/tru.jpg" && echo OK rinieri\tru.jpg || echo ERROR rinieri\tru.jpg
curl.exe -f -L -s -S -o "lacruz\FRG1GRE.jpg" "https://www.lacruz.it/images/FRG1GRE_w_huc78afde331f5c2018bfaadf3f46ecb68_115529_250x250_resize_q90_box.jpg" && echo OK lacruz\FRG1GRE.jpg || echo ERROR lacruz\FRG1GRE.jpg
curl.exe -f -L -s -S -o "lacruz\NA32M1G.jpg" "https://www.lacruz.it/images/NA32M1G_w_hu00eeb6c0b14ae01530aaec762ef62f9e_341520_250x250_resize_q90_box.jpg" && echo OK lacruz\NA32M1G.jpg || echo ERROR lacruz\NA32M1G.jpg
curl.exe -f -L -s -S -o "lacruz\FR05PEL.jpg" "https://www.lacruz.it/images/FR05PEL_w_hu1e7baf8ae08033775af01c130b9bc5c8_88480_250x250_resize_q90_box.jpg" && echo OK lacruz\FR05PEL.jpg || echo ERROR lacruz\FR05PEL.jpg
curl.exe -f -L -s -S -o "lacruz\34385LC.jpg" "https://www.lacruz.it/images/34385LC_w_hu0a7f07b2ff1beb7034489e68be1ae91d_241141_250x250_resize_q90_box.jpg" && echo OK lacruz\34385LC.jpg || echo ERROR lacruz\34385LC.jpg
curl.exe -f -L -s -S -o "lacruz\FR00BRA.jpg" "https://www.lacruz.it/images/FR00BRA_w_hu0bac3e40039adc7226c4ec90fd3ce218_96263_250x250_resize_q90_box.jpg" && echo OK lacruz\FR00BRA.jpg || echo ERROR lacruz\FR00BRA.jpg
curl.exe -f -L -s -S -o "lacruz\87150LC.jpg" "https://www.lacruz.it/images/87150LC_w_hu53064595e07c840c06bc249749e46cf1_162859_250x250_resize_q90_box.jpg" && echo OK lacruz\87150LC.jpg || echo ERROR lacruz\87150LC.jpg
echo.
echo Listo.
pause
