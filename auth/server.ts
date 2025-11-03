import{ app} from './src/app.js';
import { connectDB } from './src/db/db.js';
import { connect } from "./src/broker/broker.js";



connectDB();    


connect()


// console.log("MONGODB_URI:", process.env.MONGODB_URI);

app.listen(3001, () => {
  console.log('Server is running on port 3001');
});


