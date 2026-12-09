const http = require('http');

const server = http.createServer((req,res) =>{
    if(req.url === '/'){
        res.write('Welcome To My home page!');
        res.end();
    }
    else if (req.url === '/about'){
        res.write('I Am A passoinate Learner');
        res.end();
    }
    else if (req.url === '/contact'){
        res.write('Contact Me:email@example.com');
        res.end();
    }
    else{
        res.write('404- Error page not Found !')
        res.end ();
    }
});

server.listen(3000, () =>{
    console.log('server is running at http://localhost:3000');
});