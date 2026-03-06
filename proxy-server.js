/*
========================================
        LVRWORKS PROXY SERVER
========================================
Company Name   : LVRWORKS
Serial Number  : LVR-PS-2026-001
Contract No    : CN-45872-IND
Contact        : +91-XXXXXXXXXX
========================================
*/

const http = require("http");
const httpProxy = require("http-proxy");

const PORT = 3000;
const TARGET = "https://lvrworks.com";

const proxy = httpProxy.createProxyServer({
    target: TARGET,
    changeOrigin: true,
    secure: false
});

const server = http.createServer((req, res) => {

    console.log(`Request: ${req.method} ${req.url}`);

    proxy.web(req, res, {}, (err) => {

        console.log("Proxy Error:", err.message);

        res.writeHead(500, {
            "Content-Type": "text/plain"
        });

        res.end("Proxy Server Error");

    });

});

server.listen(PORT, () => {

console.log("==================================");
console.log("        LVRWORKS PROXY SERVER");
console.log("Serial No   : LVR-PS-2026-001");
console.log("Contract No : CN-45872-IND");
console.log("Contact     : +91-XXXXXXXXXX");
console.log("==================================");

console.log(`Server running at http://localhost:${PORT}`);

});