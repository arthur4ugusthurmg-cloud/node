'use strict';
const http=require('http');
const {Server}=require('socket.io');
const server=http.createServer();
const io=new Server(server,{cors:{origin:(process.env.ALLOWED_ORIGIN||'http://localhost:8080').split(','),methods:['GET','POST']}});
// TODO: verify N3BOT JWT at handshake and derive empresaId from signed claims.
// The webhook currently persists JSON. Add a trusted internal publisher/queue to emit
// whatsapp:message only to the authenticated room empresa:<empresaId>.
io.on('connection',socket=>socket.emit('n3bot:ready',{connected:true}));
server.listen(Number(process.env.PORT||3001),()=>console.log('N3BOT Socket.IO on port '+(process.env.PORT||3001)));
