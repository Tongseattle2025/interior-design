const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const app = express();
const port = process.env.PORT || 3001;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors({ origin: '*' }));

// Serve the static frontend
app.use(express.static(path.join(__dirname, '../client/public')));

const upload = multer({ dest: uploadsDir });

app.post('/api/generate', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('No image uploaded');
        }

        const imagePath = req.file.path;
        const style = req.body.style || 'Modern';
        const prompt = `Redesign this room photo into ${style} interior style. Keep layout consistent, realistic materials, correct lighting, photorealistic.`;

        const form = new FormData();
        form.append('model', 'gpt-image-1');
        form.append('prompt', prompt);
        //form.append('size', '1024x1024');
        form.append('image', fs.createReadStream(imagePath));

        const resp = await fetch('https://api.openai.com/v1/images/edits', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: form
        });

        if (!resp.ok) {
            const errText = await resp.text();
            throw new Error(`OpenAI error: ${resp.status} ${errText}`);
        }

        const json = await resp.json();
        const b64 = json.data && json.data[0] && json.data[0].b64_json;
        if (!b64) {
            throw new Error('No image returned by model');
        }

        const buffer = Buffer.from(b64, 'base64');
        res.setHeader('Content-Type', 'image/png');
        res.send(buffer);

        fs.unlink(imagePath, () => {});
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message || 'Generation failed');
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/public/index.html'));
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});


