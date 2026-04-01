const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors'); 
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, '/')));

app.get('/api/residents', (req, res) => {
    const dataPath = path.join(__dirname, 'data.json');
    fs.readFile(dataPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "data.json not found" });
        }
        res.setHeader('Content-Type', 'application/json');
        res.send(data);
    });
});

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/rooms', (req, res) => res.sendFile(path.join(__dirname, 'rooms.html')));
app.get('/resident', (req, res) => res.sendFile(path.join(__dirname, 'resident.html')));

app.listen(PORT, () => {
    console.log(`✨ Lavender World Backend running at http://localhost:${PORT}`);
});