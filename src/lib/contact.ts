export const contactAction = "contact";
export const limits = {name: 100, replyTo: 160, subject: 160, message: 3000};
export const fields = Object.keys(limits) as Array<keyof typeof limits>;
export type ContactMessage = Record<keyof typeof limits, string>;

export function parseContact(value: unknown): ContactMessage | null {
    if (!value || typeof value !== "object") return null;
    const source = value as Record<string, unknown>;
    const data = {} as ContactMessage;
    for (const field of fields) {
        const input = source[field];
        if (typeof input !== "string" || input.length > limits[field] || input.trim().length < 2) return null;
        if (field !== "message" && /[\r\n]/.test(input)) return null;
        data[field] = input.trim();
    }
    const contact = data.replyTo.replace(/[۰-۹٠-٩]/g, d => String(d.charCodeAt(0) & 15));
    const phone = contact.replace(/[\s()-]/g, "");
    if (/^\+?\d{8,15}$/.test(phone)) data.replyTo = phone;
    else if (!/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(contact)) return null;
    return data;
}
