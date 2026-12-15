import { Router } from "express";
// import * as myTripsController from "../controllers/myTripsController.ts";
import * as tripController from "../controllers/tripController.ts"
import * as tripValidator from "../validators/tripValidator.ts"

export const tripRouter = Router();

tripRouter.get("/:id", tripValidator.validateTripID, tripController.tripGet)

tripRouter.post('/:id/newactivity', tripValidator.validateNewActivity, tripController.newActivityPost)

tripRouter.patch('/:id/deleteactivities', tripValidator.validateTripID, tripController.deleteActivitiesPatch)

tripRouter.delete('/:id/deleteactivity/:activityId', tripValidator.validateTripAndActivityID, tripController.deleteActivityDelete)

tripRouter.get('/:id/allactivities', tripValidator.validateTripID, tripController.activitiesGet)

tripRouter.patch('/:id/settime/:activityId', tripValidator.validateStartTime, tripController.activityStartTimePatch)

tripRouter.patch('/:id/editactivity/:activityId', tripValidator.validateEditTrip, tripController.activityEditPatch)