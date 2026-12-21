# ModII (Módulo II)

Cliente de WhatsApp accesible para personas con afasia. Con una sola tecla, la persona envía a su cuidador un mensaje predefinido que expresa una necesidad ("Tengo sed", "Tengo dolor", "EMERGENCIA", etc.), sin tener que escribir.

Nació en el semillero de investigación del Colegio San José de Castilla IED, dentro de la iniciativa **"Piedra a Piedra: IA para Todos"**, y se presentó en ExpoCiencia y en la Alcaldía Local de Kennedy (Bogotá).

> **Estado:** prototipo. Funciona de extremo a extremo, pero todavía no se ha probado con una persona con afasia.

![Interfaz de ModII](docs/screenshot.jpg)

## Cómo funciona

La interfaz es una cuadrícula de nueve tarjetas, cada una con una necesidad y un número del 1 al 9. Al presionar la tecla correspondiente, el cliente web envía una petición HTTP a la API, y la API entrega el mensaje al número de WhatsApp del cuidador.

| Tecla | Mensaje |
|-------|---------|
| 1 | Tengo hambre |
| 2 | Tengo sed |
| 3 | Tengo que ir al baño |
| 4 | Tengo dolor |
| 5 | EMERGENCIA |
| 6 | Es hora de mi medicamento |
| 7 | Quiero descansar |
| 8 | Tengo frío o calor |
| 9 | Necesito hablar contigo |

El número de teléfono del cuidador se escribe en el campo de la esquina superior derecha, en formato internacional y sin el signo `+` (por ejemplo, `573001234567`).

El sistema es modular. El cliente solo necesita una API que reciba `to` y `message`, así que se puede reemplazar WhatsApp por otro canal (Telegram, por ejemplo) o la entrada de teclado por otro dispositivo, como un mando de consola, sin tocar la otra parte.

## Estructura

```
ModII/
├── web-client/   # Interfaz: Astro + Svelte + TypeScript
└── whatsapp/     # API: Hono + Baileys (conexión a WhatsApp)
```

## Stack

- **Cliente:** Astro, Svelte 5, TypeScript (adaptador `@astrojs/node`).
- **API:** Hono sobre Node.js, `@whiskeysockets/baileys` para la conexión a WhatsApp y `pino` para los logs.

## Requisitos

- Node.js 22.12 o superior.
- Una cuenta de WhatsApp que quede vinculada a la API como dispositivo (la del paciente o una dedicada).

## Instalación y uso

### 1. API de WhatsApp

```bash
cd whatsapp
npm install
npm run dev
```

La primera vez, la terminal muestra un código QR. Escanéalo desde WhatsApp en **Dispositivos vinculados → Vincular un dispositivo**. La sesión se guarda en `whatsapp/auth_info_baileys/`, así que no hay que repetirlo en los siguientes arranques.

La API queda disponible en `http://localhost:3012`.

### 2. Cliente web

En otra terminal:

```bash
cd web-client
npm install
npm run dev
```

Abre `http://localhost:4321`, escribe el número del cuidador y presiona una tecla del 1 al 9.

> Para que el cliente encuentre la API, `<<completar: archivo o variable donde se define la URL de la API>>`.

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Devuelve `{ "status": "ok" }`. |
| `GET` | `/health` | Estado de la conexión con WhatsApp. |
| `POST` | `/messages` | Envía un mensaje. |

Ejemplo de `POST /messages`:

```bash
curl -X POST http://localhost:3012/messages \
  -H "Content-Type: application/json" \
  -d '{"to": "573001234567", "message": "Tengo sed"}'
```

Respuestas:

- `200` → `{ "success": true }`
- `400` → faltan los campos `to` o `message`.
- `503` → WhatsApp no está conectado.

## Seguridad

- **Nunca subas `whatsapp/auth_info_baileys/` al repositorio.** Contiene las credenciales de la sesión de WhatsApp. Debe estar en `.gitignore`, igual que `node_modules/`.
- La API no tiene autenticación. Úsala solo en red local o detrás de un proxy que la proteja; no la expongas directamente a internet.
- Baileys es una librería no oficial. Usar WhatsApp de esta forma va contra los términos del servicio y puede llevar a la suspensión de la cuenta, por lo que conviene usar un número dedicado.

## Limitaciones conocidas

- Sin pruebas con usuarios reales.
- El puerto de la API (`3012`) está escrito directamente en el código y todavía no se configura con variables de entorno.
- `/health` indica `connected` en cuanto existe el socket, aunque la conexión aún no esté completamente abierta.
- Sin pruebas automatizadas.

## Ideas a futuro

- Variables de entorno para el puerto y la URL de la API.
- Autenticación en la API.
- Mensajes y teclas configurables.
- Soporte para otros canales (Telegram) y dispositivos (mando de consola).

## Licencia

Consulta el archivo [LICENSE](LICENSE).
