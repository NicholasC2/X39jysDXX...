let ip: Promise<string> = Promise.resolve("unknown");

export function setIp(value: Promise<string>) {
    ip = value;
}

export async function getCoolIDforCoolPeople(): Promise<string> {
    const resolvedIp = await ip;

    const fingerprint = [
        resolvedIp,
        navigator.userAgent,
        navigator.language,
        navigator.platform,
        screen.width,
        screen.height,
        screen.colorDepth,
        Intl.DateTimeFormat().resolvedOptions().timeZone,
        navigator.hardwareConcurrency,
        (navigator as any).deviceMemory ?? 0
    ].join("|");

    const encoded = new TextEncoder().encode(fingerprint);
    const hash = await crypto.subtle.digest("SHA-256", encoded);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}