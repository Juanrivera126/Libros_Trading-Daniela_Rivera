# Simuladores de «¿Cómo funciona el trading?»

El libro (`index.html`, formato iCartesiLibri) incluye cinco simuladores interactivos. Cada uno es un único archivo HTML autocontenido (sin librerías ni conexión a internet) y está en `interactivos/`.

| Simulador | Archivo | Qué es |
|---|---|---|
| Matemáticas de una operación | `interactivos/simulador_pyl_riesgo.html` | P&L, rendimiento, riesgo/beneficio, apalancamiento, expectativa y curva de capital |
| Oferta y demanda | `interactivos/simulador_oferta_demanda.html` | Curvas Qd y Qs, equilibrio P\*, libro de órdenes derivado |
| Velas japonesas | `interactivos/simulador_velas.html` | Constructor de velas, formación en vivo y reto de patrones |
| Tendencias | `interactivos/simulador_tendencias.html` | Línea de tendencia, estructura de precio, SMA, ROC y confluencia de señales |
| Simulador de trading | `interactivos/simulador_trading.html` | Operar con capital virtual y obtener un informe de sesión |

---

## 1. Dónde están en el libro

Los simuladores ocupan **una sola página**, con el botón de ampliar (esquina superior derecha) para abrirlos en pantalla grande. En vista normal se apilan en una columna con desplazamiento; ampliados se ven con su diseño de dos columnas.

| Capítulo | Pág. | Simulador | Cómo se integró | Póster |
|---|---|---|---|---|
| Introducción | **10** | Matemáticas de una operación | Página **nueva** a la izquierda del primer capítulo (que empieza en la 11, a su derecha) | `posters/p10a.png` |
| Oferta y demanda | **57** | Oferta y demanda | **Sustituye** al «Puzle Memoriza» (`cap6/memoriza.html`) | `posters/p57.png` |
| Velas japonesas | **65** | Velas japonesas | **Sustituye** al «Puzle de intercambio de piezas» (`cap7/intercambio.html`) | `posters/p65.png` |
| Tendencias | **81** | Tendencias | **Sustituye** a la actividad de arrastre (`cap9/arrastre.html`) | `posters/p81.png` |
| Cierre del libro | **82** | Simulador de trading | Página **nueva**; el logo de Descartes queda a su derecha | `posters/p82.png` |

**Cómo se mantuvo la paginación.** El libro se lee en pliegos (par a la izquierda, impar a la derecha) y los capítulos y las infografías a doble página dependen de ello. Para no descolocarlos:

- La página 10 nueva se compensó retirando la infografía «El punto de encuentro de compradores y vendedores» (`images/contenido/c12.png`, antes en la pág. 11). Así, desde la pág. 12 todo conserva su número original.
- Las páginas 57, 65 y 81 ya existían: no cambian la cuenta.
- La pág. 82 es la última antes del logo, por lo que no afecta a nada.

Pliegos resultantes: (10, 11), (56, 57), (64, 65), (80, 81) y (82, logo). El libro, revisado página a página en el navegador, carga cada simulador en su sitio.

**Quedan sin usar** (siguen en disco, por si se quieren recuperar): `interactivos/cap6/memoriza.html`, `interactivos/cap7/intercambio.html`, `interactivos/cap9/arrastre.html` y `images/contenido/c12.png`.

### Qué páginas del libro desarrolla cada simulador

| Simulador | Fórmulas y conceptos que ejercita | Págs. |
|---|---|---|
| Matemáticas de una operación | P&L = (Pv − Pc)·V, rendimiento R, RR, apalancamiento, Stop Loss, margen; B con costes y venta en corto | 7–9, 20–21, 36–37 |
| Oferta y demanda | Qd = a − bP, Qs = c + dP, P\* = (a − c)/(b + d), exceso de oferta y demanda, libro de órdenes, órdenes de mercado que desplazan el equilibrio temporalmente | 12, 44–45, 52–53 |
| Velas japonesas | O, H, L, C, B = \|C − O\|, Wu, Wl, Doji, martillo, estrella fugaz, lectura en contexto, formación de una vela OHLC | 58–61, 68 |
| Tendencias | Máximos y mínimos (HH, HL, LH, LL), P(t) = mt + b, SMA, ROC, confluencia de señales | 69, 74–77 |
| Simulador de trading | Todo lo anterior: bid/ask/spread, órdenes, comisiones, apalancamiento, Margin Call, modelo dP = μP dt + σP dW, velas, SMA | 7–9, 13, 20–21, 28, 36–37, 45, 58–61, 76 |

## 2. Qué contiene cada simulador

| Simulador | Pestañas / secciones |
|---|---|
| Matemáticas de una operación | 1 Calculadora (P&L, rendimiento, RR, liquidación; Stop Loss, Take Profit y Salida arrastrables) · 2 Expectativa y curva de capital (60 «traders» con el mismo plan) · 3 Reto numérico (9 tipos de problema) |
| Oferta y demanda | Gráfico P–Q con equilibrio, precio de mercado arrastrable, noticias y órdenes de mercado, libro de órdenes derivado y reto de predicción |
| Velas japonesas | 1 Constructor (arrastra O, H, L, C) · 2 Formación en vivo desde ticks · 3 Reto de patrones en contexto |
| Tendencias | 1 Línea de tendencia y estructura (regresión, pivotes) · 2 Medias móviles, ROC y confluencia · 3 Reto |
| Simulador de trading | Mercado simulado con órdenes de mercado, límite y stop, SL/TP, apalancamiento, noticias con salto de precio e informe de sesión |

## 3. Actividades sugeridas (para el texto de apoyo del libro)

**Matemáticas de una operación**
- Con una compra a 100, arrastra el Take Profit hasta que el ratio sea 1:2. ¿Qué tasa de aciertos mínima necesitas para no perder? *(1/(1 + RR) ≈ 33 %)*.
- Sube el apalancamiento a 1:100. ¿Qué porcentaje en contra del precio liquida la posición?
- En la pestaña 2, compara «40 % de aciertos y RR 1:2» con «80 % y RR 1:0,2». ¿Cuál gana dinero a largo plazo?
- Sube el riesgo al 15 % por operación con el plan rentable. ¿Qué ocurre con la cuenta?

**Oferta y demanda**
- Pulsa «Sube la demanda» y anota cómo cambian P\* y Q\*. Repite con la oferta y compara.
- Arrastra el precio de mercado por encima de P\* y observa cómo vuelve al equilibrio.
- Lanza una «compra grande» a mercado: ¿el efecto es permanente o temporal? ¿Por qué?
- Completa el reto de predicción: ¿qué pasa con P y Q ante cada noticia?

**Velas japonesas**
- Construye un martillo con Wl ≥ 2 B. ¿Cuándo deja de ser Doji?
- Cambia el umbral del Doji y de «mecha larga» (≫). ¿Es objetiva la definición del libro?
- En la formación en vivo, deja la presión neutra y sube la volatilidad. ¿Qué tipo de velas salen?
- En el reto, fíjate en la tendencia previa: ¿por qué importa para el martillo y la estrella fugaz?

**Tendencias**
- Traza tu línea de tendencia sobre un tramo alcista y compárala con la regresión. ¿Qué calidad de ajuste obtienes?
- Cambia la sensibilidad de los pivotes y observa cuándo la estructura pasa de alcista a «mixta».
- Busca un momento con confluencia 3/3 y otro «sin confluencia». ¿Qué señal falla?
- En el reto, decide si una tendencia gana o pierde impulso mirando el ROC.

**Simulador de trading**
- Opera 10 veces con Stop Loss y Take Profit 1:2 y revisa el informe.
- Prueba apalancamiento 1:500 con una posición grande y provoca un Margin Call.
- Pulsa «Noticia −» con una posición abierta: ¿el Stop Loss se ejecuta al precio que fijaste?
- Compara tu tasa de aciertos con el mínimo que exige tu ratio real.

## 4. Notas técnicas

- Un solo `.html` cada uno; funcionan sin conexión. Tema oscuro fijo (no siguen el modo claro/oscuro del libro).
- Los precios son **simulados** (modelo estocástico del libro, pág. 45); no son datos de mercado reales.
- `tendencias`, `simulador_trading` y la pestaña 2 de `pyl_riesgo` tienen **semilla**: con la misma semilla todos ven el mismo mercado, útil para comparar resultados en clase. `velas` y `oferta_demanda` usan azar libre.
- Las pestañas se pueden abrir directamente con `?tab=p1`, `?tab=p2` o `?tab=p3` (en `pyl_riesgo`, `velas` y `tendencias`), y `&solo=1` oculta la barra de pestañas. Sirve para reutilizar un mismo archivo en otra página del libro.
- Verificados en Chromium con pruebas automáticas de cálculo, de clasificación y de generación de retos, y dentro del libro real (carga de cada simulador en su página). El arrastre se probó con eventos de puntero sintéticos.
- **No verificado:** el botón de ampliar (pantalla completa o ventana emergente) y el uso táctil real. El entorno de pruebas no permite pantalla completa. Conviene probar ambos en un navegador normal y en un móvil o tableta.
- `?tab=` y `&solo=1` se probaron simulando la URL, porque el visor del entorno de pruebas elimina la cadena de consulta de los archivos locales.

## 5. Correcciones aplicadas al libro

Copias de seguridad: `index.original.html` e `interactivos/cap4/tarjetas.original.html`.

| Pág. | Antes | Después |
|---|---|---|
| 3 | Autor «Daniel Rivera García» (en el resto del libro es Daniela) | «Daniela Rivera García» |
| 9 | `RR = Riesgo/Beneficio`, pero el texto dice que 1:2 es arriesgar uno para ganar dos (contradictorio) | `RR = Beneficio/Riesgo`; «un ratio de 1:2 (es decir, RR = 2)» |
| 12 | `Qd(P) = Qs(P)` y «menor/mayor que P» (sin diferenciar el equilibrio del precio de mercado) | `Qd(P*) = Qs(P*)`; «P\* es el precio de equilibrio»; comparaciones con P\* |
| 20 | «Pask es el precio de demanda… Pbid es el precio de oferta» (invertido) | Ask = precio de venta que piden los vendedores (al que el trader compra); Bid = precio de compra que ofrecen los compradores (al que el trader vende) |
| 21 | `B_short = (Pcompra − Pventa)·Q − C` con Pcompra = recompra (más bajo) y Pventa = venta inicial: da signo contrario al correcto | `B_short = (Pventa − Precompra)·Q − C`, con `P_recompra` y `P_venta` definidos sin ambigüedad |
| 28 | «el precio de oferta iguala o supera al precio de demanda» para `Pb ≥ Pa` (confuso) | «el precio máximo que ofrece el comprador (bid) iguala o supera el mínimo que pide el vendedor (ask)» |
| 37 | `10,000` se compone como «10, 000» en KaTeX | `10\,000` |
| 37 | «irrecoverables» | «irrecuperables» |
| 37 (pie de figura) | «El broker facilita acceso con costos y controles.» | «El bróker facilita el acceso con costes y controles.» |
| 40 (interactivo `cap4/tarjetas.html`) | «diferencia entre el precio de compra (ask) y el precio de venta (bid)» | «diferencia entre el precio de venta (ask) y el precio de compra (bid)» |
| 52 | «articipen» | «participen» |
| 68 | «Un grafico»; «precio de cierre ($C$, máximo…» (paréntesis sin cerrar) | «Un gráfico»; «($C$), máximo…» |
| 73 | «Puzle Jisaw» | «Puzle Jigsaw» |
| 75 (pie de figura) | «Patrone de precios.» | «Patrones de precios.» |

### Imágenes: corregidas y restos pendientes

Las tres infografías con errores ya están corregidas en lo esencial. Quedan estos detalles menores:

| Pág. | Archivo | Resuelto | Queda |
|---|---|---|---|
| 59 | `images/contenido/c72.jpg` | «PRECIO MÍNIMO» en ambas velas, «CUERPO REAL», sin «PERÍODO» duplicado | El recuadro central dice «entre el apertura y el precio de cierre» (falta «precio de») |
| 74 | `images/contenido/c91.jpg` | Sin «Lorem ipsum» ni «MODERN COLORFUL INFOGRAPHIC»; la línea verde ya es «Ascendente» | La etiqueta naranja descendente repite «Tendencia» («Línea de Tendencia / Tendencia Descendente») |
| 54–55 | `images/contenido/c63.jpg` | Textos legibles y coherentes | «VEDA.» bajo la escala derecha (¿«VENTA»?), «INDICADOR 2:» suelto y «ZONAS DE SOPORTE» repetido |

### Observaciones editoriales

- **Bid y ask.** El libro usa dos puntos de vista, ambos válidos: el del mercado (págs. 7 y 28: compra = bid, venta = ask) y el del trader (pág. 36: «precio al que se puede comprar (Ask)»). Tras las correcciones no hay contradicciones, pero convendría una frase en la pág. 36 que lo aclare. Los simuladores usan: **Ask = precio al que el trader compra; Bid = precio al que vende**.
- **`extra/katex/copy-tex.min.css`** no existe y el navegador lo avisa en consola. No afecta a la lectura; basta quitar esa línea del `<head>` o añadir el archivo.
- **Créditos (pág. 4):** conviene añadir una línea indicando que los simuladores se generaron con asistencia de IA.
- **Figura 25 (pág. 75):** doble techo y hombro-cabeza-hombro no se desarrollan en el texto ni en ningún simulador. Podría añadirse una pestaña de patrones a `simulador_tendencias.html`.
- **Comentarios `<!-- pag N -->`:** los de las págs. 10 y 11 ya reflejan la nueva distribución; el resto de la numeración no cambia.
