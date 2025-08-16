const http=require('http');
const fs=require('fs');
const port=8000;

const requestHandle=(req,res)=>{
    let filename=''
    
    switch(req.url){
        case '/':
            filename='Home.html'
            break;

        case '/about':
            filename='About.html'
            break;

        default:
            filename='Error.html'
    }

    fs.readFile(filename,'utf8',(err,data)=>{
        if(err){
            console.log("error",err)
            return;
        }

        res.end(data)
    })
}

const server=http.createServer(requestHandle);
server.listen(port,(err)=>{
    if(err){
        console.log("error",err);
        return false;
    }
    console.log("server start:", port)
})