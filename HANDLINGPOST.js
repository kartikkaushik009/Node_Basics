const http =require('http');
const Server = http.createServer((req,res)=>{
    if(req.method === 'POST'&& req.url==='/submit'){
        let body ='';
        req.on('data', (chunk)=>{
            body += chunk.toString();
        });
        req.on('end',()=>{
            console.log('Recieved data:', body);
            res.writeHead(200,{'Content-Type': 'text/plain'});
            res.end('Data RECIEVED Successfully');
        });
    }else{
         res.writeHead(404,{'Content-Type': 'text/plain'});
            res.end('404 NOT FOUND');
    }
}); 

Server.listen(3000,() =>{
    console.log('server running at http://localhost:3000/');
});