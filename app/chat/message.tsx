import ChatUser, { User } from "./user";

export interface Message {
    txt: string;
    author: User;
}

export default function ChatMessage({ message }: { message: Message }) {
    return (
        <div>
            <ChatUser user={message.author}/>
            <span className="wrap-break-word">{message.txt}</span>
        </div>
    )
}