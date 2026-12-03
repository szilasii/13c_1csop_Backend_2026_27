import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();


export  const authenticate = (req: any, res: Response, next: NextFunction) => {
    const token = req.headers?.["x-access-token"] as string
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET as string) as { id: number };
        req.user = decodedToken;
        next();
    } catch (error) {
        console.log("Token verification error:", error);
        return res.status(401).json({ message: "Invalid token" });
    }
}
export default authenticate