import { handleValidation } from "./handleValidation.ts";
import { body, param } from "express-validator";
import { prisma } from "../db/db.ts";

export const validateGetTrip = [
    param('id')
        .isInt().withMessage("ID must be an integer")
        .toInt(),
    handleValidation
]

