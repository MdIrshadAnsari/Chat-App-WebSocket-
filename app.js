const express = require('express')
const app = express()
const http = require('http')
const path = require('path')
const{Server} = require('socket.io')


app.use(express.static(path.join(__dirname, 'public')))
const server = http.createServer(app)
const io = new Server(server)

//Socket.io
io.on('connection', (socket)=>{
   socket.on('user-message', (message=>{
  //  console.log("a new user message", message)
    io.emit("send-message", message)
   }))
})


app.get('/', (req, res)=>{
    return res.sendFile('/public/index.html')
})

server.listen(8000, ()=>{
    console.log(`Server Started at port 9000`)
})