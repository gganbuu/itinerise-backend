import { handleValidation } from "./handleValidation.ts";
import { body, param } from "express-validator";
import { prisma } from "../db/db.ts";

export const validateNewTrip = [
    body("name")
        .isString()
        .trim()
        .notEmpty().withMessage("Trip name cannot be empty.")
        .isLength({min: 1, max: 50}).withMessage("Trip name cannot be more than 50 characters."),
    body("destination")
        .isString()
        .trim()
        .notEmpty().withMessage("Trip destination cannot be empty.")
        .isLength({min: 1, max: 50}).withMessage("Trip name cannot be more than 50 characters."),
    body("startDate")
        .isISO8601().withMessage("Start Date must be a valid date"),
    body("endDate")
        .isISO8601().withMessage("End Date must be a valid date")
        .custom((endDate, { req }) => {
            if (new Date(endDate) < new Date (req.body.startDate)) {
                throw new Error("End date cannot be before start date");
            }
            return true;
        }),
    handleValidation
]

export const validateDeleteTrip = [
    param("id")
        .isInt({min: 1}).withMessage("ID must be an integer")
        .toInt(),
    handleValidation
]