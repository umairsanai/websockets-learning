import { WebSocket, WebSocketServer } from "ws";
// import express from "express";


const server = new WebSocketServer({ port: 3000 }, () => {
    console.clear();    
    console.log("Server started on port 3000...");
});


server.on("connection", (socket, request) => {

    socket.on("message", (data) => {
        
        console.log(`Request Message: ${data.toString()}`);
        
        server.clients.forEach(client => {
            if (client.readyState === client.OPEN)
                client.send(`From Server: ${data.toString()}`);
        });
    });
    
    socket.on("error", (error) => {
        console.log(`Error occured: ${error.message}`);
    });

    socket.on("close", () => {
        console.log("Connection Closed!");
    });
});