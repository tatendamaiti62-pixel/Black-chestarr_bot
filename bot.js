const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const qrcode = require('qrcode-terminal');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req,res)=>res.send('Black Chestarr Bot is Live!'));
app.listen(PORT, ()=>console.log('Server on '+PORT));

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('auth');
  const sock = makeWASocket({ auth: state, printQRInTerminal: false, logger: require('pino')({level:'silent'}) });
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', (u)=>{
    const { connection, lastDisconnect, qr } = u;
    if(qr){ console.log('=== SCAN THIS QR ==='); qrcode.generate(qr, {small:true}); }
    if(connection==='close'){
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Closed, reconnecting...', shouldReconnect);
      if(shouldReconnect) start();
    } else if(connection==='open'){ console.log('✅ CONNECTED! Black Chestarr is Online!'); }
  });
  sock.ev.on('messages.upsert', async ({messages})=>{
    const msg = messages[0];
    if(!msg.message || msg.key.fromMe) return;
    const from = msg.key.remoteJid;
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';
    if(text.toLowerCase()==='.menu' || text.toLowerCase()==='hi' || text.toLowerCase()==='hello'){
      await sock.sendMessage(from, {text: '🔥 *BLACK CHESTARR BOT* 🔥\n\nNyora .menu kuti uone menu\nBot iri online!'});
    }
    if(text.toLowerCase()==='.menu'){
      await sock.sendMessage(from, {text: '🔥 *MENU* 🔥\n\n.menu - Menu\n.ping - Check bot\n.owner - Owner'});
    }
    if(text.toLowerCase()==='.ping'){
      await sock.sendMessage(from, {text: 'Pong! 🏓 Bot iri kushanda!'});
    }
  });
}
start();
