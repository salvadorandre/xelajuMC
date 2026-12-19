# Bajo las Lunas de Xelajú

Archivo editorial de afición en Astro y Tailwind CSS. Las fichas muestran torneo y rival, y despliegan el dato breve con un control nativo, igual que la carta. Las transiciones de Astro y la animación de goleadores son mejoras de cliente.

## Ejecutar

```sh
pnpm install
pnpm dev
```

Abrí la dirección que muestra Astro. Para generar el sitio estático en `dist/`, usá `pnpm build`; para revisarlo localmente, `pnpm preview`.

## Personalizar antes de compartir

- Editá `DEDICATORIA_ESPECIAL` en `src/data/xelaju.ts` para cambiar el saludo, el mensaje y la firma. Ahí también están los hitos, las fichas y la nota editorial de actualidad. No hay alimentación de marcadores en directo.
- Los colores y las familias tipográficas se definen en `@theme`, en `src/styles/global.css`. Las utilidades de Tailwind para cada sección viven en su componente `.astro`.

La carta desplegable es una sorpresa visual, no es privada: si publicás el sitio, cualquiera que tenga acceso a la página puede leerla.

### Recursos visuales

- [Escudo de Xelajú MC, Kevco17](https://commons.wikimedia.org/wiki/File:Escudo_CSD_Xelaj%C3%BA_MC.png) · [PNG directo](https://upload.wikimedia.org/wikipedia/commons/7/71/Escudo_CSD_Xelaj%C3%BA_MC.png) · CC0 según Commons. Se recorta al contorno circular mediante CSS para ocultar su margen blanco.
- [Estadio Mario Camposeco](https://commons.wikimedia.org/wiki/File:MarioCamposeco.jpg) · [JPG directo](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/MarioCamposeco.jpg/1280px-MarioCamposeco.jpg) · CC0.
- [Parque Centroamérica, Harry Diaz 93](https://commons.wikimedia.org/wiki/File:Parque_Central_de_Quetzaltenango,_Guatemala.jpg) · [JPG directo](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Parque_Central_de_Quetzaltenango%2C_Guatemala.jpg/1280px-Parque_Central_de_Quetzaltenango%2C_Guatemala.jpg) · CC BY-SA 4.0.

Las copias en `public/media/` se sirven localmente y se recortan en pantalla. No se incluyeron fotos de celebraciones sin verificar sus permisos de reutilización.
# xelajuMC
