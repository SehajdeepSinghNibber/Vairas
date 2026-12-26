import app from "./src/app.js";
import { config } from "./src/config/config.js";
import http from 'http';
import { connectDB } from "./src/db/db.js";

const server = http.createServer(app);
const PORT = config.PORT;

const startServer = async()=>{
    try {
        await connectDB()
        server.listen(PORT,()=>{
            console.log("Server is listening at PORT:",PORT);
        })
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

startServer()
