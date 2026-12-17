import type { Request, Response } from "express";
import { LoginDto, RegisterDto } from "../database/dto/auth.dto.js";
import { asyncHandlerAndValidation } from "../middleware/withValidation.middlware.js";
import { HttpStatus } from "../config/http.config.js";

export const registerController = asyncHandlerAndValidation(RegisterDto,"body",async (req:Request,res:Response,registerDto) => {
    return res.status(HttpStatus.CREATED).json({
        message:"user created successfully"
    })
})

export const loginController = asyncHandlerAndValidation(LoginDto,"body",async(req:Request,res:Response,loginDto) => {

    return res.status(HttpStatus.CREATED).json({
        message:"user logged in successfully",
        
    })
})