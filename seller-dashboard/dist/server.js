import { app } from "./src/app.js";
import { connect } from "./src/broker/broker.js";
// import { listner } from "./src/broker/listner.js";
import { connectDB } from "./src/db/db.js";
connectDB();
app.listen(3007, () => {
    console.log("server is running on port 3007");
});
//# sourceMappingURL=server.js.map