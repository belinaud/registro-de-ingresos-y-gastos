# Registro de Ingresos y Gastos

## Información básica

**Descripción:** Página web interactiva para llevar el control del dinero. El usuario carga sus ingresos y sus gastos, y la página calcula automáticamente el total ingresado, el total gastado y el saldo (ingresos menos gastos). Su objetivo principal es mostrar de forma simple cuánto dinero queda disponible. Los gastos se clasifican por categoría (Comida, Transporte u Otros) y cualquier movimiento se puede eliminar si hubo un error.

**Autor:** Roberto Belinaud

**Institución:** IES "Manuel Belgrano" – Instituto Superior Manuel Belgrano

**Fecha de creación:** 18/12/2026

## Funcionalidades

- Agregar ingresos con descripción y monto.
- Agregar gastos con descripción, monto y categoría.
- Validación de datos: no se aceptan descripciones vacías ni montos en cero, negativos o inválidos.
- Tablas de ingresos y de gastos, con botón para eliminar cada movimiento.
- Resumen con total ingresado, total gastado y saldo. El saldo se muestra en verde si es positivo y en rojo si es negativo, con un mensaje según el resultado.
- Botón "Limpiar todo" para empezar de cero.
- Secciones con instrucciones de uso y consejos de ahorro.

## Estructura del proyecto

```
registro-ingresos-gastos/
├── index.html
├── styles.css
├── script.js
└── README.md
```

| Archivo | Función |
| --- | --- |
| `index.html` | Estructura de la página: secciones, formularios, tablas, listas y pie de página. |
| `styles.css` | Estilos de la página: colores, tipografía, diseño centrado con ancho máximo, botones, tablas y la clase `.hide` que oculta el resumen. |
| `script.js` | Lógica de la página: lee los datos de los formularios, los valida, calcula los totales y el saldo, dibuja las tablas y muestra el resumen. |
| `README.md` | Documentación del proyecto. |

## Tecnologías utilizadas

- **HTML5:** estructura y contenido de la página.
- **CSS3:** diseño y estilos, en un archivo externo.
- **JavaScript (ES6):** interactividad y cálculos, en un archivo externo y sin librerías.
- **Git y GitHub:** control de versiones y alojamiento del repositorio.

No se usa ningún framework ni librería externa.

## Instrucciones de uso

No requiere instalación ni comandos para ejecutarse.

1. Descargá o cloná el repositorio:

   ```bash
   git clone https://github.com/<tu-usuario>/<nombre-del-repositorio>.git
   ```

2. Asegurate de que `index.html`, `styles.css` y `script.js` estén en la misma carpeta.
3. Abrí el archivo `index.html` con cualquier navegador (Chrome, Firefox, Edge). Alcanza con hacer doble clic sobre el archivo.

Para usar la página:

1. Cargá tus ingresos con una descripción y un monto.
2. Cargá tus gastos con una descripción, un monto y una categoría.
3. Mirá el resumen para conocer tu saldo.
4. Si te equivocás, eliminá el movimiento con el botón "Eliminar" o usá "Limpiar todo" para empezar de nuevo.

Los datos se guardan solo en la memoria del navegador: si se recarga la página, se pierden.

## Contribuciones

Las contribuciones son bienvenidas. Para colaborar:

1. Hacé un fork del repositorio.
2. Creá una rama para tu cambio:
bash
git checkout -b mi-mejora
3. Hacé tus cambios y guardalos con un commit descriptivo:
bash
git commit -m "Describe el cambio realizado"
4. Subí la rama a tu fork:
bash
git push origin mi-mejora
5. Abrí un Pull Request explicando qué cambiaste y por qué.
