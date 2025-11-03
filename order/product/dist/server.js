import { app } from "./src/app.js";
import { connect } from "./src/broker/broker.js";
import { connectDB } from "./src/db/db.js";
connect();
connectDB();
app.listen(3001, () => {
    console.log("server is running on port 3001");
});
//# sourceMappingURL=server.js.map