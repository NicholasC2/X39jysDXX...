import { useState } from "react";

export default function ID({ id }: { id: string }) {
    const [copied, setCopied] = useState(false);
    
    async function copyID(e: React.MouseEvent) {
        e.preventDefault();
        
        await window.navigator.clipboard.writeText(id);

        setCopied(true);

        setInterval(() => {
            setCopied(false);
        }, 500)
    }

    return <div className="w-full flex text-nowrap overflow-hidden gap-2">
        <div className="overflow-auto">
            <small className="w-full" >ID: {id}</small>
        </div>
        <button onClick={copyID} disabled={copied} >{copied ? "Copied!" : "Copy ID"}</button>
    </div>
}