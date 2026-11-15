import { HttpStatus, type HttpStatusCodeType } from "../config/http.config.js";
import { ErrorCodeEnum, type ErrorCodeEnumType } from "../enums/errorCodeEnum.js";

export class AppError extends Error {
    public statusCode: HttpStatusCodeType;
    public errorCode: ErrorCodeEnumType;

    constructor(
        message: string,
        statusCode:HttpStatusCodeType = HttpStatus.INTERNAL_SERVER_ERROR,
        errorCode:ErrorCodeEnumType = ErrorCodeEnum.INTERNAL_SERVER_ERROR
    ) {
        super(message);

        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.errorCode = errorCode;

        Error.captureStackTrace(this, this.constructor);
    }
}

export class InternalServerException extends AppError {
    constructor(message = "Internal Server Error") {
        super(message);
    }
}

export class HttpException extends AppError {
    constructor(
        message: string,
        statusCode: HttpStatusCodeType,
        errorCode?: ErrorCodeEnumType
    ) {
        super(message, statusCode,errorCode);
    }
}

export class NotFoundException extends AppError {
    constructor(
        message = "Resource Not Found",
        errorCode = ErrorCodeEnum.RESOURCE_NOT_FOUND
    ) {
        super(message, HttpStatus.NOT_FOUND, errorCode);
    }
}

export class BadRequestException extends AppError {
    constructor(
        message = "Bad Request",
        errorCode = ErrorCodeEnum.VALIDATION_ERROR
    ) {
        super(message, HttpStatus.BAD_REQUEST, errorCode);
    }
}

export class UnauthorizedException extends AppError {
    constructor(
        message = "Unauthorized Access",
        errorCode = ErrorCodeEnum.ACCESS_UNAUTHORIZED
    ) {
        super(message, HttpStatus.UNAUTHORIZED, errorCode);
    }
}