import { AppDataSource } from "../config/database.config.js"

export const initializeDatabase = async () => {
    try {
        await AppDataSource.initialize();
        console.log('database connected successfully')
    } catch (error) {
        console.error("database connection Error ",error);
        process.exit(1)
    }
}