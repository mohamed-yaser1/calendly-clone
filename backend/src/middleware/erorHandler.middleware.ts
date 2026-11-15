import type { ErrorRequestHandler } from "express";
import { HttpStatus } from "../config/http.config.js";
import { AppError } from "../utils/appError.js";

export const errorHandler:ErrorRequestHandler = (err:Error,req,res,next) => {
    console.log(`error occured in ${req.path} `,err);

    if(err instanceof SyntaxError){
        return res.status(HttpStatus.BAD_REQUEST).json({
            message:"invalid json syntax please check your request"
        })
    }
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            message:err.message,
            errorCode:err.errorCode,

        })
    }

    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message:"internal server error",
        error:err?.message || 'unKnown error has occurred'
    })
}

//oDhvLMSouPF7sYd0