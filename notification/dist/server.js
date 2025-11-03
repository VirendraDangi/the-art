import { app } from "./src/app.js";
import { connect } from "./src/broker/broker.js";
import { listner } from "./src/broker/listner.js";
connect().then(() => {
    listner();
});
app.listen(3006, () => {
    console.log("server is connected on port 3006");
});
//# sourceMappingURL=server.js.map