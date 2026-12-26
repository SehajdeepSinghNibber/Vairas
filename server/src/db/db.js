import { config } from "../config/config.js";
import mongoose from "mongoose";

const MONGO_URI = config.MONGO_URI

export const connectDB =  async () => {
    try {
        const conn = await mongoose.connect(MONGO_URI);
        console.log("MONGODB is connected:",conn.connection.host);

    } catch (error) {
        console.error(error)
        console.log("Connection to MONGO DB failed");
        process.exit(1);
    }
}