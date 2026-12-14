# Diseño de interfaz

Esta guía reúne los patrones visuales que se comparten entre las pantallas de la tienda. Los
colores funcionales viven en `src/styles/global.css`; los componentes compartidos están en
`src/shared/ui/`.

## Temas y tokens

- `sistema` es la preferencia inicial. Sigue el tema del sistema operativo y cambia cuando cambia
  esa preferencia.
- `claro` y `oscuro` son elecciones explícitas; se guardan en `localStorage` con la clave
  `panini-tema`.
- Usa tokens por función (`--color-fondo`, `--color-texto`, `--color-accion`, `--color-error`) en
  componentes. Reserva los tokens `--color-marca*` para superficies de marca como encabezado,
  pie y hero.
- La escala `--espacio-1` a `--espacio-7` y los tokens `--movimiento-respuesta` y
  `--curva-interaccion` son la base para mantener ritmo y transiciones coherentes.
- Las opciones del tema deben conservar texto visible, `aria-pressed` y una marca visual de la
  selección. Los iconos decorativos llevan `aria-hidden="true"`.

## Patrones compartidos

### Acciones

Usa `Boton` para mantener estados, foco y tamaño coherentes.

```tsx
<Boton variante="primario" onClick={comprar}>
  Comprar ahora
</Boton>
<Boton variante="secundario" onClick={verExistencias}>
  Existencias en sucursales
</Boton>
```

- `primario`: acción principal de la vista.
- `secundario`: acción alternativa, como abrir filtros o consultar existencias.
- `exito`: confirmación positiva, cuando el color acompaña un texto que explica el resultado.
- `fantasma`: acción auxiliar de baja prominencia, como limpiar filtros.

Las acciones solo con icono necesitan nombre accesible; los iconos decorativos se ocultan a lectores
de pantalla. El estado seleccionado debe anunciarse con `aria-pressed` y también distinguirse
visualmente de forma que no dependa solo del color.

### Estados de contenido

Usa `Estado` para carga, listas vacías y errores. El título debe explicar qué pasa y la descripción
debe indicar el siguiente paso cuando haga falta.

```tsx
<Estado
  tipo="error"
  titulo="No pudimos cargar el catálogo"
  descripcion="Revisa tu conexión e inténtalo de nuevo."
  accion={{ etiqueta: 'Reintentar', onClick: reintentar }}
/>
```

Los mensajes de éxito usan `role="status"`; los errores que requieren atención usan `role="alert"`.
Los controles deshabilitados conservan su etiqueta y exponen su estado nativo.

### Paneles y galerías

- `Panel` es para filtros, carrito y cuenta: usa un título claro, permite cerrar con Escape y no
  ocultes acciones importantes fuera del panel.
- `Portada` muestra `frente`, `reverso` o `interior`; si falta el archivo, presenta una portada
  temporal con texto que explica que la imagen está pendiente.
- Las tarjetas y la ficha mantienen una relación de aspecto estable para la portada. Usa
  `object-fit: contain` para mostrar la imagen completa sin deformarla.

### Contenido y adaptación

- Deja que títulos, correos y descripciones largas ocupen más líneas; evita `nowrap`, elipsis y
  alturas fijas que oculten información.
- Los controles táctiles principales usan al menos `2.75rem` de alto. Mantén espacio entre
  controles vecinos.
- Revisa la composición en móvil, tableta y escritorio; las reglas actuales de catálogo, inicio y
  ficha están en sus CSS Modules junto al componente.

## Movimiento e iconografía

- Lucide es la única biblioteca de iconos de interfaz. Si no hay un símbolo adecuado, acompaña la
  acción con texto; no agregues SVG de iconos de otra fuente.
- El movimiento debe confirmar estado o relación. Usa los tokens de movimiento y conserva
  transiciones pequeñas dentro de 150–300 ms.
- Los efectos no esenciales solo se activan cuando `prefers-reduced-motion` permite movimiento.
  No agregues animaciones continuas decorativas.

## Validación pendiente

La revisión de código comprobó los tokens principales de contraste y la cobertura de estados. Antes
de considerar validado el diseño, revisar en navegador:

- catálogo, detalle y cuenta a 320 px, 768 px y escritorio;
- zoom de texto al 200 %, especialmente títulos largos, formularios y la selección de tema;
- los tres temas y los estados de hover, foco, seleccionado, deshabilitado, error y éxito;
- alto contraste del sistema y movimiento reducido;
- si las personas encuentran búsqueda, filtros y compra, y entienden los mensajes después de una
  acción.

Hipótesis por validar: los nombres visibles de los controles bastan para que una persona nueva
encuentre los filtros y complete una compra de demostración sin ayuda.
