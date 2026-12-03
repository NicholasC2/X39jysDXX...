"use client";

import { useEffect, useState } from "react";
import ChatMessage, { Message } from "./chat/message";
import { getCoolIDforCoolPeople } from "./coolIDforCoolPeople";
import { socket } from "./chat/socket";
import ID from "./chat/id";

export default function Home() {
	const [id, setId] = useState("");
	const [name, setName] = useState("Anon");

	const [messages, setMessages] = useState<Message[]>([]);
	const [message, setMessage] = useState("");

	const [connected, setConnected] = useState(false);

    useEffect(() => {
		function onConnected() {
			setConnected(true);
		}

		function onDisconnected() {
			setConnected(false);
		}

		function onMessage(msg: any) {
			const message: Message = msg.data;

			setMessages(prev => [message, ...prev])
		}

		socket.on("connect", onConnected);
		socket.on("disconnect", onDisconnected);
		socket.on("message", onMessage);

        socket.connect();

		if (socket.connected) {
			setConnected(true);
		} else {
			socket.connect();
		}

		getCoolIDforCoolPeople().then(setId);

		return () => {
			socket.off("connect", onConnected);
			socket.off("disconnect", onDisconnected);
			socket.off("message", onMessage);
		};
    }, []);

	function sendMessage(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if(message.length == 0) return;

		socket.send({
			type: "send_message",
			data: {
				author: {
					name,
					id
				},
				txt: message
			}
		})

		setMessage("");
	}

	return connected
	? (
		<div className="h-full min-h-0 flex flex-col flex-1 overflow-hidden">
			<div className="flex flex-col-reverse flex-1 min-h-0 overflow-y-clip" >
				{messages.map((m, i) => <ChatMessage message={m} key={i} />)}
			</div>

			{id 
			? <div className="flex flex-col gap-2 shrink-0">
				<div className="flex md:flex-row flex-col items-center overflow-clip gap-2">
					<div className="flex flex-row gap-2 items-center">
						<label>name:</label>
						<input type="text" value={name || ""} onChange={(e) => setName(e.target.value)} />
					</div>
					<ID id={id} />
				</div>
				<form className="flex flex-row gap-2 items-center" onSubmit={sendMessage}>
					<input className="w-full" type="text" value={message} onChange={(e)=>setMessage(e.target.value)} />
					<button type="submit">Send</button>
				</form>
			</div>
			: "Resolving ID..."}
		</div>
	)
	: (
		<div className="flex flex-row items-center justify-center flex-1">
			Connecting...
		</div>
	)
}
