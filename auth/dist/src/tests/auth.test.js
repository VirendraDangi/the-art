import request from "supertest";
import { app } from "../app.js"; // make sure this exports your Express app
describe("Auth API", () => {
    let testUser = {
        username: "testuser",
        email: "test@example.com",
        password: "password123",
    };
    test("Register a new user", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send(testUser);
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("message", "User registered successfully");
    });
    test("Login with valid credentials", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: testUser.email, password: testUser.password });
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("token");
    });
    test("Login with invalid credentials", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: testUser.email, password: "wrongpassword" });
        expect(res.statusCode).toBe(401);
        expect(res.body).toHaveProperty("error");
    });
});
//# sourceMappingURL=auth.test.js.map