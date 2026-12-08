import { Router } from "express";
// import * as myTripsController from "../controllers/myTripsController.ts";
import * as tripController from "../controllers/tripController.ts"
import * as tripValidator from "../validators/tripValidator.ts"

export const tripRouter = Router();

tripRouter.get("/:id", tripValidator.validateGetTrip, tripController.tripGet)

tripRouter.post('/:id/newactivity', tripValidator.validateNewActivity, tripController.newActivityPost)

tripRouter.patch('/:id/deleteactivities', tripValidator.validateDeleteActivities, tripController.deleteActivitiesPatch)

tripRouter.delete('/:id/deleteactivity/:activityId', tripValidator.validateDeleteActivity, tripController.deleteActivityDelete)

tripRouter.get('/:id/allactivities', tripController.activitiesGet)

tripRouter.patch('/:id/settime/:activityId', tripController.activityStartTimePatch)

tripRouter.patch('/:id/editactivity/:activityId', tripController.activityEditPatch)