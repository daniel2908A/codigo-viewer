const express = require('express');
const cors = require('cors');
const imaps = require('imap-simple');
const { simpleParser } = require('mailparser');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ⚠️ CONFIGURA TU CORREO AQUÍ
const config = {
  imap: {
    user: 'gsvoa2414@gmail.com',
    password: 'dufj hexq phbv lvli',
    host: 'imap.gmail.com',
    port: 993,
    tls: true,
    authTimeout: 3000
  }
};

app.post('/codigo', async (req, res) => {
  try {
    const connection = await imaps.connect(config);
    await connection.openBox('INBOX');

    const messages = await connection.search(['ALL'], { bodies: [''] });

    if (messages.length === 0) {
      return res.json({ codigo: null });
    }

    const last = messages[messages.length - 1];
    const raw = last.parts[0].body;

    const parsed = await simpleParser(raw);

    const match = parsed.text.match(/\b\d{6}\b/);

    res.json({ codigo: match ? match[0] : null });

    connection.end();

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error' });
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));