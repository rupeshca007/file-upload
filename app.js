const http = require('http')
const server = http.createServer((req,res) =>{
    console.log(req.url)
    if(req.url=="/about"){
        res.end('hi')
    }
    if(req.url=="/profile"){
        res.end('profile')
    }
})
server.listen(3000,()=>{
    console.log('server is running')
})
