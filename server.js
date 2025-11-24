const express = require('express');
const cors = require('cors');
const { findBadIPs } = require('./functions');

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());


app.use(express.urlencoded({ extended: true }));

app.use(express.json());

// Main endpoint - accepts input from web browser
app.get('/', (req, res) => {
    
    const items = req.query.items || '';
    
    // Create output structure
    const output = {
        error: false,
        items: items,
        ip_status: []
    };
    
    //process the items and find bad ips
    if (items) {
        const ipStatus = findBadIPs(items);
        output.ip_status = ipStatus;
    }
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(output);
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});

