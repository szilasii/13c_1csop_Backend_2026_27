import dotenv from "dotenv"
dotenv.config()
class Config {
    secret: string;
    db:any;
    constructor() {
            this.db =  {
                host: process.env.DB_HOST || "localhost",
                user: process.env.DB_USER || "root",
                password: process.env.DB_PASSWORD || "jelszo",
                database: process.env.DB_NAME || "webshop",
                charset: process.env.DB_CHARSET || "utf8mb4_unicode_ci"
            },
            this.secret = process.env.JWT_SECRET || "macika"
        
    }
    }

    const config = new Config()
export default config