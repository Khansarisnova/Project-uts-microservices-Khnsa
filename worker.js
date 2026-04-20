const stompit = require('stompit');

// Konfigurasi ActiveMQ
const activemqConfig = {
    host: 'localhost',
    port: 61613,
    connectHeaders: {
        'login': 'admin',
        'passcode': 'admin',
        'host': '/'
    }
};

const QUEUE_NAME = '/queue/registration_queue';

// Simulasi pengiriman email
function sendEmailNotification(userData) {
    return new Promise((resolve) => {
        console.log('\n📧 [LOG] Mengirim email verifikasi ke:', userData.email);
        console.log(`📧 [LOG] Subject: Verifikasi Pendaftaran UMUKA`);
        console.log(`📧 [LOG] Body: Halo ${userData.name}, terima kasih telah mendaftar di UMUKA.`);
        
        setTimeout(() => {
            console.log(`✅ [LOG] Berhasil! User ${userData.name} dari prodi ${userData.prodi} telah terdaftar.`);
            console.log(`📅 [LOG] Waktu pendaftaran: ${userData.registeredAt}`);
            console.log('━'.repeat(60));
            resolve();
        }, 1000);
    });
}

// Subscribe ke queue
function startWorker() {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║   📧 Notification Worker Started      ║
    ║   Monitoring: ${QUEUE_NAME}     ║
    ║   Status: Listening for messages...   ║
    ╚═══════════════════════════════════════╝
    `);

    stompit.connect(activemqConfig, (error, connection) => {
        if (error) {
            console.error('❌ Gagal konek ke ActiveMQ:', error.message);
            console.log('🔄 Mencoba konek ulang dalam 5 detik...');
            setTimeout(startWorker, 5000);
            return;
        }

        console.log('✅ Terkoneksi ke ActiveMQ');
        
        const subscribeHeaders = {
            'destination': QUEUE_NAME,
            'ack': 'client-individual'
        };

        connection.subscribe(subscribeHeaders, (error, message) => {
            if (error) {
                console.error('Error subscribe:', error.message);
                return;
            }

            let body = '';
            message.on('data', (chunk) => {
                body += chunk;
            });

            message.on('end', async () => {
                try {
                    const userData = JSON.parse(body);
                    console.log('\n📨 [LOG] Pesan baru diterima dari queue!');
                    console.log(`📨 [LOG] Data: ${body}`);
                    
                    await sendEmailNotification(userData);
                    
                    connection.ack(message);
                    console.log('✅ Pesan di-acknowledge dan dihapus dari queue\n');
                    
                } catch (error) {
                    console.error('❌ Error memproses pesan:', error.message);
                }
            });
        });

        connection.on('error', (error) => {
            console.error('Connection error:', error.message);
        });
    });
}

process.on('SIGINT', () => {
    console.log('\n\n🛑 Worker dihentikan...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n\n🛑 Worker dihentikan...');
    process.exit(0);
});

startWorker();