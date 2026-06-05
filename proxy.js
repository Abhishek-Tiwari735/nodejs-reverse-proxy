const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();

// Serve the frontend HTML file
app.use(express.static(path.join(__dirname, 'public')));

// THE REVERSE PROXY
app.use('/api', createProxyMiddleware({ 
    target: 'http://127.0.0.1:5000', // Changed to force IPv4 connection
    changeOrigin: true,
    logLevel: 'debug' // This will print routing info in your terminal!
}));

app.listen(3000, () => console.log('Reverse Proxy running on port 3000'));