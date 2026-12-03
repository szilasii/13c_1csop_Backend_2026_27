import dotenv from "dotenv"
dotenv.config()
class Config {
    constructor() {
        return {
            db: {
                host: process.env.DB_HOST || "localhost",
                user: process.env.DB_USER || "root",
                password: process.env.DB_PASSWORD || "jelszo",
                database: process.env.DB_NAME || "webshop"
            },
            secret: process.env.JWT_SECRET || "macika"
        }
    }
    }

    const config = new Config()
    console.log (config)
export default config