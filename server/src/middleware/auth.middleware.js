import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

export const authUser = async (req, res, next) => {
    try {
        const token =
            req.cookies?.token ||
            req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                error: "Please Authenticate"
            });
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        console.log("Auth error:", error.message);

        return res.status(401).json({
            error: "Unauthorized User"
        });
    }
};