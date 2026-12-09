const http = require('http');
const server = http.createServer((req, res) => {
    res.write('Amar Prothom Node.js server kaj korchhe!');
    res.end();
});

 server.listen(3000, () => {
    console.log('Server chalu hoyechhe : http://localhost:3000');
 });
