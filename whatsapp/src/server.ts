import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { getWhatsAppSocket } from './whatsapp.js'

const app = new Hono()

app.get('/', (c) => {
    return c.json({
        status: 'ok'
    })
})

app.get('/health', (c) => {
    const sock = getWhatsAppSocket()

    return c.json({
        whatsapp: sock ? 'connected' : 'disconnected'
    })
})

app.post('/messages', async (c) => {
    const sock = getWhatsAppSocket()

    if (!sock) {
        return c.json(
            {
                error: 'WhatsApp is not connected'
            },
            503
        )
    }

    const body = await c.req.json()

    const { to, message } = body

    if (!to || !message) {
        return c.json(
            {
                error: 'to and message are required'
            },
            400
        )
    }

    const jid = `${to}@s.whatsapp.net`

    await sock.sendMessage(jid, {
        text: message
    })

    return c.json({
        success: true
    })
})

serve({
    fetch: app.fetch,
    port: 3012
})

console.log('API running on http://localhost:3012')
