import amqplib, { type Channel, type Connection } from "amqplib";
export declare let channel: Channel, connection: Connection;
export declare const connect: () => Promise<amqplib.Connection | undefined>;
export declare const pulishQueue: (queueName: string, data?: {}) => Promise<void>;
export declare const subcribeToQueue: (queueName: string, calback: (data: any) => Promise<void>) => Promise<void>;
//# sourceMappingURL=broker.d.ts.map