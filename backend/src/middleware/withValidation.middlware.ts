import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator"
import type { NextFunction, Request, Response } from "express";
import { asyncHandler } from "./asyncHandler.middleware.js";
import { HttpStatus } from "../config/http.config.js";
import { ErrorCodeEnum } from "../enums/errorCodeEnum.js";

type ValidationSource = "body" | "params" | "query";

export function asyncHandlerAndValidation<T extends object>(
  dto: new () => T,
  source: ValidationSource = "body",
  handler: (req: Request, res: Response, dto: T) => Promise<any>
) {
  return asyncHandler(withValidation(dto, source)(handler));
}

export function withValidation<T extends object>(
  DtoClass: new () => T,
  source: ValidationSource = "body"
) {
  return function (
    handler: (req: Request, res: Response, dto: T) => Promise<any>
  ) {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const dtoInstance = plainToInstance(DtoClass, req[source]);
        const errors = await validate(dtoInstance);

        if (errors.length > 0) {
          return formatValidationError(res, errors);
        }

        return handler(req, res, dtoInstance);
      } catch (error) {
        next(error);
      }
    };
  };
}

function formatValidationError(res: Response, errors: ValidationError[]) {
  return res.status(HttpStatus.BAD_REQUEST).json({
    message: "Validation failed",
    errorCode: ErrorCodeEnum.VALIDATION_ERROR,
    errors: errors.map((err) => ({
      field: err.property,
      message: err.constraints,
    })),
  });
}