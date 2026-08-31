import makeWASocket, {
    DisconnectReason,
    useMultiFileAuthState
} from '@whiskeysockets/baileys'
import { Boom } from '@hapi/boom'
import qrcode from 'qrcode-terminal'

let sock: ReturnType<typeof makeWASocket> | undefined

export async function connectToWhatsApp() {
    const { state, saveCreds } =
        await useMultiFileAuthState('auth_info_baileys')

    sock = makeWASocket({
        auth: state
    })

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update

        if (qr) {
            qrcode.generate(qr, { small: true })
        }

        if (connection === 'close') {
            const shouldReconnect =
                (lastDisconnect?.error as Boom)?.output?.statusCode !==
                DisconnectReason.loggedOut

            console.log(
                'connection closed due to',
                lastDisconnect?.error,
                ', reconnecting:',
                shouldReconnect
            )

            if (shouldReconnect) {
                connectToWhatsApp()
            }
        } else if (connection === 'open') {
            console.log('WhatsApp connected')
        }
    })

    sock.ev.on('creds.update', saveCreds)

    return sock
}

export function getWhatsAppSocket() {
    return sock
}
