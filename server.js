const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const stompit = require('stompit');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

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

// Fungsi mengirim pesan ke ActiveMQ
function sendToQueue(userData) {
    return new Promise((resolve, reject) => {
        stompit.connect(activemqConfig, (error, connection) => {
            if (error) {
                console.error('Gagal konek ke ActiveMQ:', error.message);
                reject(error);
                return;
            }

            const frame = connection.send({
                'destination': QUEUE_NAME,
                'content-type': 'application/json'
            });

            const message = JSON.stringify(userData);
            frame.write(message);
            frame.end();

            connection.disconnect();
            console.log(`✅ Pesan terkirim ke queue: ${userData.email}`);
            resolve();
        });
    });
}

// API Endpoint untuk registrasi
app.post('/api/register', async (req, res) => {
    const { name, email, prodi } = req.body;

    if (!name || !email || !prodi) {
        return res.status(400).json({
            success: false,
            message: 'Semua field (name, email, prodi) harus diisi!'
        });
    }

    const userData = {
        id: Date.now(),
        name: name,
        email: email,
        prodi: prodi,
        registeredAt: new Date().toISOString()
    };

    try {
        await sendToQueue(userData);
        res.json({
            success: true,
            message: 'Pendaftaran sedang diproses, silakan cek email secara berkala.',
            data: userData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal memproses pendaftaran',
            error: error.message
        });
    }
});

// Halaman form registrasi
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>UMUKA - Pendaftaran Akun</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 500px;
                    margin: 50px auto;
                    padding: 20px;
                    background: #f5f5f5;
                }
                .container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 { color: #333; text-align: center; }
                input, select {
                    width: 100%;
                    padding: 10px;
                    margin: 10px 0;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                }
                button {
                    width: 100%;
                    padding: 10px;
                    background: #007bff;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                }
                button:hover { background: #0056b3; }
                .message {
                    margin-top: 20px;
                    padding: 10px;
                    border-radius: 5px;
                    display: none;
                }
                .success {
                    background: #d4edda;
                    color: #155724;
                    border: 1px solid #c3e6cb;
                }
                .error {
                    background: #f8d7da;
                    color: #721c24;
                    border: 1px solid #f5c6cb;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📝 Pendaftaran Akun UMUKA</h1>
                <form id="registerForm">
                    <input type="text" id="name" placeholder="Nama Lengkap" required>
                    <input type="email" id="email" placeholder="Email" required>
                    <select id="prodi" required>
                        <option value="">Pilih Program Studi</option>
                        <optgroup label="Diploma IV (D4)">
                            <option value="D4 Keperawatan Anestesiologi">D4 Keperawatan Anestesiologi</option>
                            <option value="D4 Teknologi Radiologi Pencitraan">D4 Teknologi Radiologi Pencitraan</option>
                            <option value="D4 Akupuntur dan Pengobatan Herbal">D4 Akupuntur dan Pengobatan Herbal</option>
                        </optgroup>
                        <optgroup label="Diploma III (D3)">
                            <option value="D3 Produksi Ternak">D3 Produksi Ternak</option>
                            <option value="D3 Perhotelan">D3 Perhotelan</option>
                            <option value="D3 Kebidanan">D3 Kebidanan</option>
                        </optgroup>
                        <optgroup label="Sarjana (S1)">
                            <option value="S1 Informatika">S1 Informatika</option>
                            <option value="S1 Fisioterapi">S1 Fisioterapi</option>
                            <option value="S1 Akuntansi">S1 Akuntansi</option>
                            <option value="S1 Peternakan">S1 Peternakan</option>
                            <option value="S1 Bisnis Digital">S1 Bisnis Digital</option>
                            <option value="S1 Ilmu Komunikasi">S1 Ilmu Komunikasi</option>
                            <option value="S1 Teknik Komputer">S1 Teknik Komputer</option>
                            <option value="S1 Hukum dan Bisnis">S1 Hukum dan Bisnis</option>
                            <option value="S1 Pendidikan Kepelatihan Olah Raga">S1 Pendidikan Kepelatihan Olah Raga</option>
                            <option value="S1 Pendidikan Bahasa Arab">S1 Pendidikan Bahasa Arab</option>
                            <option value="S1 Manajemen">S1 Manajemen</option>
                            <option value="S1 Psikologi">S1 Psikologi</option>
                            <option value="S1 Pendidikan Jasmani">S1 Pendidikan Jasmani</option>
                            <option value="S1 Pendidikan Bahasa Inggris">S1 Pendidikan Bahasa Inggris</option>
                            <option value="S1 Pendidikan Guru Sekolah Dasar">S1 Pendidikan Guru Sekolah Dasar</option>
                            <option value="S1 Hukum">S1 Hukum</option>
                            <option value="S1 Ilmu Pemerintah">S1 Ilmu Pemerintah</option>
                        </optgroup>
                    </select>
                    <button type="submit">Daftar Sekarang</button>
                </form>
                <div id="message" class="message"></div>
            </div>

            <script>
                document.getElementById('registerForm').onsubmit = async (e) => {
                    e.preventDefault();
                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const prodi = document.getElementById('prodi').value;
                    
                    const messageDiv = document.getElementById('message');
                    
                    try {
                        const response = await fetch('/api/register', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ name, email, prodi })
                        });
                        
                        const data = await response.json();
                        
                        messageDiv.style.display = 'block';
                        if (data.success) {
                            messageDiv.className = 'message success';
                            messageDiv.innerHTML = '✅ ' + data.message;
                            document.getElementById('registerForm').reset();
                        } else {
                            messageDiv.className = 'message error';
                            messageDiv.innerHTML = '❌ ' + data.message;
                        }
                        
                        setTimeout(() => {
                            messageDiv.style.display = 'none';
                        }, 3000);
                    } catch (error) {
                        messageDiv.style.display = 'block';
                        messageDiv.className = 'message error';
                        messageDiv.innerHTML = '❌ Terjadi kesalahan server';
                    }
                };
            </script>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║   🚀 User Registration Service        ║
    ║   Running on: http://localhost:${PORT}    ║
    ║   ActiveMQ Queue: registration_queue  ║
    ╚═══════════════════════════════════════╝
    `);
});