const express = require('express');
const app = express();
const PORT = 3000;

// 1. The Homepage (Contains a hidden clue)
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head><title>Secure Corporate Portal</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; margin-top: 50px;">
            <h1>Welcome to the Corporate Employee Portal</h1>
            <p>Please log in using the desktop client.</p>
            </body>
        </html>
    `);
});

// 2. The robots.txt file (Reveals the secret directory)
app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send("User-agent: *\nDisallow: /api/v1/dev-backup");
});

// 3. The Vulnerable API Endpoint (Where the flag is hidden)
app.get('/api/v1/dev-backup', (req, res) => {
    const userRole = req.query.role || 'guest';
    
    if (userRole.toLowerCase() === 'admin') {
        res.json({ 
            success: true, 
            status: "System Operational",
            flag: "GCS{r0b0t5_4r3_y0ur_b35t_fr13nd5_2026}" 
        });
    } else {
        res.status(403).json({ 
            success: false, 
            error: "Access Denied", 
            message: "Role 'admin' required to view system configurations. Current role: " + userRole 
        });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`CTF Challenge Server running on http://localhost:${PORT}`);
});