import { app } from "./src/app.js";
import http from "http";
import { initSocketServer } from "./src/socket/socket.server.js";
import cors from "cors";
const httpServer = http.createServer(app);
initSocketServer(httpServer);
httpServer.listen(3005, () => {
    console.log("server is running on port 3005");
});
//# sourceMappingURL=server.js.map