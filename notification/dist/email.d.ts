import "./config/env.js";
interface emailOption {
    to: string;
    subject: string;
    text?: string;
    html?: string;
}
export declare const sendEmail: ({ to, subject, text, html }: emailOption) => Promise<void>;
export {};
//# sourceMappingURL=email.d.ts.map