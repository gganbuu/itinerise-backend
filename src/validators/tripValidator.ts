import { handleValidation } from "./handleValidation.ts";
import { body, param } from "express-validator";
import { Temporal } from "temporal-polyfill";   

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


export const validateNewActivity = [
    param('id')
        .isInt().withMessage("Trip ID must be an Integer")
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


export const validateStartTime = [
    param('id')
        .isInt().withMessage("Trip ID must be an Integer")
        .toInt(),
    param('activityId')
        .isInt().withMessage("Activity ID must be an Integer")
        .toInt(),
    body('startTime')
        .exists().withMessage("startTime is required, (use null to unschedule)"),
    body('startTime')
        .optional({ values: "null"})
        .isISO8601().withMessage("startTime must be a valid date or null"),
    handleValidation    
]

export const validateEditTrip = [
    ...validateNewActivity,
    ...validateStartTime,
    body('startTime')
        .custom((startTime, {req }) => {
            const start = Temporal.Instant.from(startTime).toZonedDateTimeISO('UTC');
            const end = start.add({ minutes: Math.round(Number(req.body.duration) * 60) });
            const nextMidnight = start.toPlainDate().add({ days: 1 }).toZonedDateTime('UTC');
            if (Temporal.ZonedDateTime.compare(end, nextMidnight) > 0) {
                throw new Error("Activity time interval cannot overlap over midnight");
            }
            return true;
        }),
    handleValidation
]

