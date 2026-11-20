import "dotenv/config";
import 'reflect-metadata';
import express from "express";
import type { NextFunction, Request, Response } from "express";
import cors from "cors";
import { config } from "./config/app.config.js";
import { HttpStatus } from "./config/http.config.js";
import { errorHandler } from "./middleware/erorHandler.middleware.js";
import { initializeDatabase } from "./database/database.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: config.FRONTEND_ORIGIN,
    credentials: true,
  }),
);

app.get("/",(req:Request,res:Response,next:NextFunction) => {
    return res.status(HttpStatus.OK).json({
        message:"hello"
    })
})

app.use(errorHandler)

app.listen(config.PORT, async () => {
    await initializeDatabase()
  console.log(`listining on port ${config.PORT}`);
});
