import { app } from './src/app.js';
import { connectDB } from './src/db/db.js';
connectDB();
// console.log("MONGODB_URI:", process.env.MONGODB_URI);
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
//# sourceMappingURL=server.js.map