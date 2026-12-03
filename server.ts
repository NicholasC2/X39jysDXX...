import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import type { User } from "./app/chat/user";
import type { Message } from "./app/chat/message";

const dev = process.env.NODE_ENV !== "production";
const app = next({
    dev,
    hostname: "localhost",
    port: 3000,
    turbopack: true
});
const handle = app.getRequestHandler();

app.prepare().then(() => {
    const httpServer = createServer(handle);

    const io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:3000"
        }
    });

    io.on("connection", (socket) => {
        socket.on("message", (msg) => {
            try {
                if (msg.type == "send_message") {
                    if (msg.data.author.id.length == 0 || msg.data.author.name.length == 0) return;
                    if (typeof msg.data.txt != "string" || msg.data.txt.length == 0) return;

                    const message: Message = {
                        author: msg.data.author,
                        txt: msg.data.txt
                    };

                    io.send({
                        type: "message",
                        data: message
                    });
                }
            } catch (error) {
                socket.send({
                    type: "error",
                    error
                });
            }
        });
    });

    httpServer.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
});