@echo off
rem Descarga las imagenes del sitio actual a la carpeta img. Doble clic una sola vez.
cd /d "%~dp0img"
set BASE=https://eyestrading.com.ar/wp-content/uploads/2022/10
curl.exe -f -L -s -S -o "bg-logo.png" "%BASE%/bg-logo.png" && echo OK bg-logo.png || echo ERROR bg-logo.png
curl.exe -f -L -s -S -o "imagen-fondo.jpg" "%BASE%/imagen-fondo.jpg" && echo OK imagen-fondo.jpg || echo ERROR imagen-fondo.jpg
curl.exe -f -L -s -S -o "ico-agroeyes.png" "%BASE%/ico-agroeyes.png" && echo OK ico-agroeyes.png || echo ERROR ico-agroeyes.png
curl.exe -f -L -s -S -o "ico-wineeyes.png" "%BASE%/ico-wineeyes.png" && echo OK ico-wineeyes.png || echo ERROR ico-wineeyes.png
curl.exe -f -L -s -S -o "ico-energyeyes.png" "%BASE%/ico-energyeyes.png" && echo OK ico-energyeyes.png || echo ERROR ico-energyeyes.png
curl.exe -f -L -s -S -o "ico-ecoeyes-verde.png" "%BASE%/ico-ecoeyes-verde.png" && echo OK ico-ecoeyes-verde.png || echo ERROR ico-ecoeyes-verde.png
curl.exe -f -L -s -S -o "cinta-riego.jpeg" "%BASE%/cinta-riego.jpeg" && echo OK cinta-riego.jpeg || echo ERROR cinta-riego.jpeg
curl.exe -f -L -s -S -o "accesorio-cintas.jpeg" "%BASE%/accesorio-cintas.jpeg" && echo OK accesorio-cintas.jpeg || echo ERROR accesorio-cintas.jpeg
curl.exe -f -L -s -S -o "Sembradora3.jpeg" "%BASE%/Sembradora3.jpeg" && echo OK Sembradora3.jpeg || echo ERROR Sembradora3.jpeg
curl.exe -f -L -s -S -o "Rinieri-7.jpeg" "%BASE%/Rinieri-7.jpeg" && echo OK Rinieri-7.jpeg || echo ERROR Rinieri-7.jpeg
curl.exe -f -L -s -S -o "lacruz.jpg" "%BASE%/lacruz.jpg" && echo OK lacruz.jpg || echo ERROR lacruz.jpg
curl.exe -f -L -s -S -o "rinieri.jpg" "%BASE%/rinieri.jpg" && echo OK rinieri.jpg || echo ERROR rinieri.jpg
echo.
echo Listo.
pause
