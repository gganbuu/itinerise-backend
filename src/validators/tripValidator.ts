import { handleValidation } from "./handleValidation.ts";
import { body, param } from "express-validator";

export const validateNewActivity = [
    param('id')
        .isInt().withMessage("Trip ID must be an integer")
        .toInt(),
    body('name')
        .isString()
        .trim()
        .isLength({min: 1, max: 50}).withMessage("Name must be less than 50 characters"),
    body('location')
        .isString()
        .trim(),
    body('duration')
        .isFloat({min: 0.25}).withMessage("Duration minutes must be at least 15 minutes"),
    body('startTime')
        .optional()
        .isISO8601(),
    body('cost')
        .optional({values: "falsy"})
        .isDecimal(),
    body('description')
        .optional({values: "falsy"})
        .isString()
        .trim()
        .isLength({min: 1, max: 150}),
    handleValidation
]

export const validateTripID = [
    param('id')
        .isInt().withMessage("Trip ID must be an Integer")
        .toInt(),
    handleValidation
]

export const validateTripAndActivityID = [
    param('id')
        .isInt().withMessage("Trip ID must be an Integer")
        .toInt(),
    param('activityId')
        .isInt().withMessage("Activity ID must be an Integer")
        .toInt(),
    handleValidation
]

export const validateStartTime = [
    ...validateTripAndActivityID,
    body('startTime')
        .exists().withMessage("startTime is required, (use null to unschedule)"),
    body('startTime')
        .optional({ values: "null"})
        .isISO8601().withMessage("startTime must be a valid date or null"),
    handleValidation    
]

