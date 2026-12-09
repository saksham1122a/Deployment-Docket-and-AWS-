import express from 'express';
import {createServer} from 'http'; 
// http module ka use karne ke liye import kiya hai iski working hai ki jab bhi koi client connect hoga to server usko handle karega aur data exchange karega.

import {Server} from 'socket.io';  
// socket.io server ka use karne ke liye import kiya hai iski working hai ki jab bhi koi client connect hoga to server usko handle karega aur data exchange karega.

import {YSocketIO} from "y-socket.io/dist/server";
// y-socket.io ka use karne ke liye import kiya hai iski working hai ki jab bhi koi client connect hoga to server usko handle karega aur data exchange karega.

const app = express();

const httpServer = createServer(app);
// httpServer ka use karne ke liye createServer function ka use kiya hai iski working hai ki jab bhi koi client connect hoga to server usko handle karega aur data exchange karega.

const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});


const ySocketIO = new YSocketIO(io)
    ySocketIO.initialize();  

// Health check route

app.get('/', (req,res) => {
    res.status(200).json({
        message: 'Server is running',
         success: true});
});

app.get('/health', (req,res) => {
    res.status(200).json({
        message: 'Server is healthy',
         success: true
        });
});

httpServer.listen(3000, () => {
  console.log('Server is running on port 3000');
});