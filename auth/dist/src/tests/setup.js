// src/tests/setup.ts
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { beforeAll, afterEach, afterAll } from '@jest/globals';
let mongoServer;
beforeAll(async () => {
    try {
        mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        // Connect to the in-memory database
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(uri);
        }
    }
    catch (error) {
        console.error('Failed to set up test database:', error);
        throw error;
    }
});
afterEach(async () => {
    try {
        // Clear all collections after each test
        const collections = mongoose.connection.collections;
        for (const key in collections) {
            const collection = collections[key];
            if (collection) {
                await collection.deleteMany({});
            }
        }
    }
    catch (error) {
        console.error('Failed to clean up test database:', error);
    }
});
afterAll(async () => {
    try {
        // Close connection and stop the in-memory server
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.dropDatabase();
            await mongoose.connection.close();
        }
        if (mongoServer) {
            await mongoServer.stop();
        }
    }
    catch (error) {
        console.error('Failed to tear down test database:', error);
    }
});
//# sourceMappingURL=setup.js.map