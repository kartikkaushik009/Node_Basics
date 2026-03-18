const http = require('http');
const server = http.createServer((req,res)=>{
    const {method ,url}= req;
    if(method ==='GET' && url ==='/'){
        res.writeHead(200,{'Content-Type': 'text/html'});
        res.end('<h1>welcome to the home page</h1>');}
        else if (method ==='GET' && url ==='/about'){
            res.writeHead(200,{'Content-Type':'text/html'});
            res.end('<h1>About us</h1>');
        }else{
            res.writeHead(404,{'Content-Type':'text/plain'});
            res.end('404 NOT FOUND');
        }
    });
server.listen(3000,() =>{
    console.log('server running at http://localhost:3000/');
});