<div align="center">

# <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3Vkb2hnMHo5b2Exa2V0eTZhbmRnYXg1cDExc2s3d3d6bWhtZ2RrciZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/60WcGA7PcpqB53IxNf/giphy.gif" width="40" alt="Kitten Café Sticker"> KITTEN CAFÉ · PROYECTO E-COMMERCE

Proyecto de e-commerce realizado para el curso de Front-End JS de **Talento Tech**.

🌐 <strong>Visitá el sitio web:</strong> <a href="https://kitten-cafe.onrender.com/" target="_blank" rel="noopener noreferrer">kitten-cafe.onrender.com</a>

</div>

Bienvenido al repositorio de **Kitten Café**, un proyecto de e-commerce desarrollado por Erik Escalante para el curso **Front-End JS** de **Talento Tech**. La cafetería de gatitos. Esta plataforma web fusiona la pasión por el café de especialidad con el encanto de los gatos.

---

## Sobre el proyecto

**Kitten Café** es una cafetería online ficticia que combina dos cosas que van muy bien juntas: el café y los gatos. La idea fue crear una página agradable, dinámica y fácil de recorrer, con una estética cálida y detalles inspirados en el mundo de las cafeterías.

Este proyecto forma parte de mi aprendizaje en desarrollo frontend. Me sirvió para practicar la estructura semántica con HTML, el diseño adaptable con CSS y la interactividad en JavaScript mediante módulos ES, carga asíncrona de datos en JSON, manipulación del DOM y persistencia en el navegador.


## ¿Qué podés encontrar en él?

- **Inicio:** catálogo dinámico de bebidas, postres y combos con descuento cargados desde archivos JSON, con botones para agregar productos al carrito y un contador actualizado en tiempo real.
- **Carrito:** visualización de los productos seleccionados, resumen de compra con detalle de ahorro en combos y total, y opciones para quitar ítems, vaciar el carrito o completar la compra con persistencia en `localStorage`.
- **Contacto:** información de ubicación, horarios y canales de contacto junto con un formulario validado para enviar consultas.
- **Sobre nosotros:** presentación de la cafetería, tarjetas con estadísticas dinámicas del menú y una sección interactiva de preguntas frecuentes (FAQ).

## Un poco acerca del diseño

Quise darle al sitio una identidad visual propia, con una paleta de tonos café, crema y dorado, tipografías amigables e ilustraciones e íconos relacionados con la temática.

También trabajé en la adaptación a distintos dispositivos, las tarjetas de productos y pequeños efectos al pasar el cursor para que navegar por la tienda resulte más agradable.

## Tecnologías utilizadas

- **HTML5** para organizar el contenido de forma semántica.
- **CSS3** (Flexbox y Media Queries) para los estilos, tarjetas, diseño responsivo y animaciones simples.
- **JavaScript (ES6+ / Módulos ES)** para la lógica del carrito, validación de formularios y renderizado dinámico del DOM.
- **Fetch API y JSON** para cargar dinámicamente los productos, enlaces del footer y preguntas frecuentes.
- **Web Storage API (`localStorage`)** para guardar el estado del carrito entre sesiones.
- **Formspree** para el envío del formulario de contacto.
- **Tipografías locales (`@font-face`)**: Playpen Sans y Comic Relief (Google Fonts).
- **Git y GitHub** para llevar el control de versiones y compartir el proyecto.

## Estructura del proyecto

```text
ecommerce-js/
│
├── css/
│   └── styles.css                        # Hoja de estilos global del proyecto
│
├── data/                                 # Archivos JSON con los datos del sitio
│   ├── combos.json
│   ├── desserts.json
│   ├── drinks.json
│   ├── faqs.json
│   └── footer-links.json
│
├── fonts/                                # Fuentes utilizadas en las páginas del sitio
│
├── img/                                  # Logotipos, íconos SVG e imágenes de productos
│
├── js/                                   # Lógica de la aplicación y manejo del DOM
│   ├── about.js
│   ├── contact.js
│   ├── index.js
│   ├── shopping-cart-functions.js
│   ├── shopping-cart.js
│   ├── storage.js
│   └── ui.js
│
├── pages/
│   ├── about.html                        # Información sobre la cafetería y FAQ
│   ├── contact.html                      # Información y formulario de contacto
│   └── shopping-cart.html                # Página del carrito de compras
│
├── .gitignore                            # Exclusión de archivos temporales del sistema
├── index.html                            # Página principal (Home)
├── LICENSE                               # Licencia del proyecto
└── README.md                             # Documentación del repositorio
```

---

## Autor

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3Vkb2hnMHo5b2Exa2V0eTZhbmRnYXg1cDExc2s3d3d6bWhtZ2RrciZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/2wh8AaMZ2jtRseDQ3C/giphy.gif" align="right" width="160" alt="Kitten Café Autor Sticker">

- GitHub: [@erikescalante](https://github.com/erikescalante)
- Email: [erikescalante.edu@gmail.com](mailto:erikescalante.edu@gmail.com)
- Instagram: [@_erikescalante](https://www.instagram.com/_erikescalante)
- [Contacto por WhatsApp](https://wa.me/qr/GWYOV75KR3HXA1)

*Proyecto realizado con ☕ y 🐾 para el curso Front-End JS de Talento Tech.*
