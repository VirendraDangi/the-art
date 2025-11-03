import { app } from "./src/app.js";
import { connectRabbit } from "./src/broker/broker.js";
import { connectDB } from "./src/db/db.js";
connectRabbit();
connectDB();
app.listen(3004, () => {
    console.log("server is running on port 3004");
});
//# sourceMappingURL=server.js.map