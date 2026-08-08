const express = require('express');
const path = require('path');
const ytdl = require('ytdl-core');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/stream', async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) {
        return res.status(400).json({ error: 'Required URL' });
    }

    try {
        res.setHeader('Content-Type', 'video/mp4');
        res.setHeader('Accept-Ranges', 'bytes');

        ytdl(videoUrl, { 
            format: 'mp4', 
            quality: 'highest',
            filter: 'audioandvideo' 
        }).on('error', (err) => {
            if (!res.headersSent) res.status(500).send('Stream error');
        }).pipe(res);

    } catch (error) {
        if (!res.headersSent) res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT);
