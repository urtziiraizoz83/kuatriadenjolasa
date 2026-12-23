# Kuatriadak · Cuatríadas

Juego para reconocer cuatríadas en estado fundamental: 7, △, −7, ø y °7. En euskera y castellano.

- **O** = Ongi (bien) · **G** = Gaizki (mal) · **E** = volver a escuchar el acorde.
- Hay que elegir al menos una opción: pentagrama, sonido o teclado.
- **Laguntza / Ayuda** muestra la estructura de cada tipo: tríada + séptima y las terceras.
- Puntos: P0 × factor^alteraciones (por defecto, 50 con 0 alteraciones y 100 con 4). Sin pentagrama, todos los acordes valen lo mismo.

## Publicarlo

Sube la carpeta `kuatriadak` entera a un repositorio con GitHub Pages activado. La página estará en `https://USUARIO.github.io/REPOSITORIO/kuatriadak/`.

## Archivos

- `js/akordeak.js`: cálculo de todos los acordes sin dobles alteraciones (Si3–La5) y reparto entre jugadores.
- `js/jokoa.js`: textos, sonido y lógica del juego.
- `img/akordeak/*.webp`: 86 acordes. Nombre = fundamental + alteración (`b`, `s`) + octava + tipo, por ejemplo `eb4-maj7.webp`.
- `fonts/`: Familjen Grotesk y Bravura (licencia SIL Open Font License).
# kuatriadenjolasa
