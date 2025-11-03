import amqplib, { type Channel, type Connection } from "amqplib";
export declare let channel: Channel, connection: Connection;
export declare const connectRabbit: () => Promise<amqplib.Connection | undefined>;
export declare const publishQueue: (queueName: string, data?: {}) => Promise<void>;
export declare const subscribeQueue: (queueName: string, calback: (data: any) => Promise<void>) => Promise<amqplib.Connection | undefined>;
//# sourceMappingURL=broker.d.ts.map