import path from "node:path";
import { config } from "./app.config.js"
import {DataSource} from "typeorm"

export const getDatabaseConfig = () => {
    const isProduction = config.NODE_ENV === "production";
    const dataBaseUrl = config.DATABASE_URL

    return new DataSource({
        type:"postgres",
        url:dataBaseUrl,
        entities:[path.join(import.meta.dirname, "../database/entities/*{.ts,.js}")],
        migrations:[path.join(import.meta.dirname, "../database/migrations/*{.ts,.js}")],
        synchronize:false,
        logging:isProduction ? false : ['error'],
        ssl:isProduction ? {rejectUnauthorized:true}:{rejectUnauthorized:false}
    })
}

export const AppDataSource = getDatabaseConfig();