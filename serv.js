const http = require('http');
const Server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end('this is server ');

});
Server.listen(3000,()=>{
    console.log('server running at http://localhost:3000/');
});