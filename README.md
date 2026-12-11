# ChatLink - Trabajo Práctico Final Frontend

Aplicación web de mensajería desarrollada con React para el trabajo práctico final de Frontend.

## Qué hace la aplicación
- Lista de conversaciones con búsqueda y filtro de no leídos usando `useSearchParams` (`?q=` y `?filter=unread`).
- Envío de mensajes en tiempo real por chat (`/chat/:chatId`).
- Formulario para crear un nuevo chat (`/nuevo-chat`).
- Formulario para editar mi perfil y cambiar entre tema claro y oscuro (`/perfil`).
- Diseño responsivo desde 320px (en móvil muestra la lista o el chat) hasta escritorio.

## Librerías usadas
- `react` y `react-dom`
- `react-router-dom`
- `lucide-react`
- `vite`

## Dificultades que tuve
- Hacer que en celulares (320px) no se amontonen la lista y el chat al mismo tiempo; lo resolví ocultando uno u otro según si hay un chat abierto en la URL.
- Que al recargar una ruta en Vercel no tire error 404, por eso agregué `vercel.json`.

## Cómo correrlo
```bash
npm install
npm run dev
```
