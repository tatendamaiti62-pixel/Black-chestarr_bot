const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth({ dataPath: './session' }),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    }
});

client.on('qr', (qr) => {
    console.log('QR_CODE:' + qr);
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Black Chestarr Bot ONLINE 24/7');
});

client.on('message', async (msg) => {
    const text = msg.body.toLowerCase().trim();
    const name = msg._data.notifyName || 'Boss';
    if (msg.from.includes('@g.us')) return;

    if (['hi','hello','hey','yo','mhoro','song','rwiyo','menu','1','2','3','4'].includes(text) || text.includes('chestarr')) {
        if (text === '1') {
            await msg.reply(`🔥 *TIRI KUMUSORO - Black Chestarr* 🔥\n\nTeerera pano:\n👉 ISA YOUTUBE LINK YAKO\n\nNyora *MENU* kuti udzokere`);
            return;
        }
        if (text === '2') {
            await msg.reply(`📅 *KUNDIBHUKA - Black Chestarr*\n\n📞 WhatsApp: +263 ISA NUMBER YAKO\n💰 Mari: ISA PRICE YAKO\n\nNyora *MENU* kuti udzokere`);
            return;
        }
        if (text === '3') {
            await msg.reply(`📱 *NDITEVERE - BLACK CHESTARR*\n\nTikTok: ISA TIKTOK LINK\nYouTube: ISA YOUTUBE LINK\nInstagram: ISA INSTAGRAM LINK\n\nTiri kumusoro 🔥\n\nNyora *MENU* kuti udzokere`);
            return;
        }
        if (text === '4') {
            await msg.reply(`🎤 *NDIANI BLACK CHESTARR?*\n\nNdakabva kughetto, ndava kumusoro!\nRwiyo rutsva TIRI KUMUSORO rwave kubuda!\n\nNyora *MENU* kuti udzokere`);
            return;
        }
        await msg.reply(`Mhoro ${name} 🔥 Ndi *BLACK CHESTARR*\n\nTiri kumusoro, hatidzokere pasi!\n\nSarudza:\n*1* - 🎵 Teerera rwiyo rwangu\n*2* - 📅 Ndibhuke ku show\n*3* - 📱 Nditevere\n*4* - 🎤 Ndiani Black Chestarr?\n\nNyora chete number!`);
    }
});

client.initialize();
