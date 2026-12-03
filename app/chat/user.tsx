import ID from "./id";

export interface User {
    name: string;
    id: string;
}

export default function ChatUser({ user }: { user: User }) {
    return (
        <div className="flex flex-row items-center gap-2">
            <b>{user.name}</b>
            <ID id={user.id} />
        </div>
    )
}