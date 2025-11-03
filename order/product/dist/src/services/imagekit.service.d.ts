export declare const uploadImage: ({ buffer, folder }: {
    buffer: Buffer;
    filename?: string;
    folder?: string;
}) => Promise<{
    url: string;
    thumbnail: string;
    id: string;
}>;
//# sourceMappingURL=imagekit.service.d.ts.map