# Contenido real que necesitamos para pulir JD Carnes

El sitio ya está publicado y funciona como **catálogo con cotización por WhatsApp y teléfono**.
No procesa pedidos ni pagos en línea; eso se confirmó al quitar el carrito.

Para la siguiente ronda de mejoras necesitamos dos cosas: **fotos reales** e **información verificada**.
Con esto podremos sustituir imágenes de banco de imágenes, corregir datos y subir el nivel visual.

---

## 1. Fotos

### Cómo enviarlas
- Formato: **JPG** (o HEIC convertido a JPG). Las de teléfono moderno sirven.
- Tamaño ideal: **entre 2 000 y 3 000 px** del lado largo; mínimo 1 200 px.
- Originales, sin filtros, sin marcas de agua ni textos encima.
- Verticales y horizontales son válidas; dime a qué corresponde cada archivo.
- No las comprimas para WhatsApp: envíalas como **documento** o por Drive/WeTransfer.

### Lista prioritaria

| Archivo a reemplazar | Qué debe mostrar | Orientación | Uso |
|---|---|---|---|
| `public/images/hero.jpg` | Su mejor corte crudo: ribeye o tomahawk con marmoleo, sobre tabla o pizarra. Luz cálida. | Horizontal 3:2 | Fondo principal (portada) |
| `public/images/plant.jpg` | Maestro cortador o equipo trabajando dentro de la planta, con bata, cofia y guantes. | Horizontal 4:3 | Planta TIF |
| `public/images/dryage.jpg` | Cámara de maduración real (lomos colgados o en rejilla, puerta, termómetro). | Horizontal 4:3 | Sección de maduración |
| `public/images/counter.jpg` | Mostrador o vitrina de la sucursal, con cortes acomodados. | Horizontal 16:9 | Sucursales |
| `public/images/asado.jpg` | Carne en la parrilla/brasa, con humo o fuego. | Horizontal 16:9 | Banda entre secciones |

### Fotos adicionales (muy recomendables)
1. **Fachada** de cada sucursal (4 fotos), con el letrero visible.
2. **Interior** de cada sucursal y del área de venta.
3. **Equipo**: retrato del maestro cortador o de los socios.
4. **Producto individual**: 1 foto por corte, sobre fondo neutro o tabla, para sustituir las
   ilustraciones SVG del catálogo. Si las consigues, las usamos en las tarjetas.
5. **Empaque al vacío** y etiqueta con lote (transmite trazabilidad TIF).
6. **Sello TIF 587** físico en la instalación o en documentos, si se puede mostrar.
7. **Ganado / corrales / recepción**, si quieren comunicar origen.
8. Logo oficial en **PNG con fondo transparente** y en **SVG** si lo tienen (hoy usamos una
   reconstrucción vectorial fiel).

### Video
- Tenemos un video de YouTube en la sección Planta (`I_Pzs7PUFuc`).
- Si consiguen un video propio (30–60 s: cortes, brasa, planta), mejor: se puede alojar en
  YouTube no listado para no hacer pesada la página.

### Se pueden cambiar sin tocar código
Si sustituyes los archivos manteniendo **el mismo nombre y ruta** en `public/images/`,
la página se actualiza sola en el siguiente despliegue.

---

## 2. Información que hay que confirmar o completar

Marca lo que aplique. Los datos actuales son provisionales.

### Empresa
- [ ] Razón social exacta y nombre comercial.
- [ ] Año real de fundación (el logo dice **DESDE 1952**; confirmar).
- [ ] RFC / datos fiscales (solo si se mostrarán en facturación o aviso legal).
- [ ] Número de registro TIF 587 y autoridad (SENASICA/SADER): confirmar vigencia.
- [ ] Correo real (hoy: `pedidos@jdcarnes.mx`; ideal: `@jdcarnes.com`).
- [ ] Redes sociales oficiales (Facebook, Instagram, TikTok) y WhatsApp comercial.

### Sucursales (una ficha por ubicación)
Para cada una de las 4:
- [ ] Dirección exacta con número, colonia, CP y ciudad.
- [ ] Teléfono fijo y WhatsApp.
- [ ] Horarios reales (incluidos festivos).
- [ ] Enlace de Google Maps (compartir ubicación).
- [ ] Foto de fachada.
- [ ] Servicios: mayoreo, menudeo, corte al gusto, entrega a domicilio, pedidos por teléfono.

### Catálogo
- [ ] Lista real de cortes que manejan (podemos quitar o agregar).
- [ ] Precios por kilo actuales y si se publican o no.
- [ ] Presentaciones (pieza, media pieza, al vacío, cajas para restaurante).
- [ ] Cortes madurados: cuántos días y bajo qué método.
- [ ] Productos adicionales: chorizo, hamburguesa, marinados, quesos, salsas.
- [ ] Disponibilidad estacional (por ejemplo, brisket solo por encargo).

### Mayoreo y logística
- [ ] Condiciones de mayoreo (volumen mínimo, descuentos, crédito).
- [ ] Cobertura de entrega y costo (Mérida, Playa del Carmen, Tulum, otras).
- [ ] Frecuencia de rutas refrigeradas.
- [ ] Formas de pago aceptadas (transferencia, efectivo, tarjeta, factura).
- [ ] Política de pedido mínimo y tiempos de preparación.
- [ ] Si entregan a hoteles/restaurantes y quién es el contacto comercial.

### Confianza y contenido
- [ ] Certificaciones o sellos que quieran mostrar (HACCP, SENASICA, TIF).
- [ ] Testimonios reales de clientes (nombre, negocio, frase, foto opcional).
- [ ] Historia breve: cómo nació, quién la dirige.
- [ ] Aviso de privacidad y términos (si se capturan datos personales).
- [ ] Preguntas frecuentes: maduración, congelado, conservación, recalentado.

---

## 3. Qué haremos con eso

1. Sustituir las 5 fotografías principales y ajustar recortes y filtros por sección.
2. Reemplazar las ilustraciones por fotos reales de producto (con respaldo si falta alguna).
3. Corregir teléfonos, direcciones, horarios y enlaces de mapas de las 4 fichas.
4. Reescribir textos de planta, maduración y mayoreo con datos verificados.
5. Añadir sección de testimonios y FAQ.
6. Revisar contraste, jerarquía y velocidad en móvil con las fotos definitivas.
7. Ajustar SEO local (títulos y descripciones) con los nombres reales de las colonias.

> Envíame los archivos por el mismo chat (si pesan poco) o comparte un enlace de Drive.
> Con la lista marcada y las fotos, hago una pasada completa de interfaz y contenido.
