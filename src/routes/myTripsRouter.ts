import { Router } from "express";
import * as myTripsController from "../controllers/myTripsController.ts";
import * as myTripsValidator from "../validators/myTripsValidator.ts"

export const myTripsRouter = Router();

myTripsRouter.get("/all", myTripsController.allTripsGet)

myTripsRouter.post("/newtrip", myTripsValidator.validateNewTrip, myTripsController.newTripPost)

myTripsRouter.delete("/delete/:id", myTripsController.tripDelete)
