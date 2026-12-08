import type { Request, Response } from "express";
import { Prisma } from "../generated/prisma/client.ts";
import { prisma } from "../db/db.ts" 

export async function newActivityPost(req: Request, res: Response) {
    const tripId = Number(req.params.id);
    if (!Number.isInteger(tripId)) {
        res.status(400).json({error: "TypeError: TripID is not an number"})
        return
    }

    const { name, category, location, duration, cost, description } = req.body;
    const durationMinutes = Math.round(Number(duration) * 60)

    try {
        const newActivity = await prisma.activity.create({
            data: {
                tripId,
                name,
                category,
                location,
                durationMinutes,
                cost,
                description
            }
        });

        res.status(201).json(newActivity)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
            res.status(404).json({ error: "Trip not found" })
            return
        }
        throw error
    }
}


export async function activitiesGet(req: Request, res: Response) {
    const tripId = Number(req.params.id)
    
    const allActivities = await prisma.activity.findMany({
        where: {tripId: tripId}
    })

    res.status(200).json(allActivities)
}

export async function tripGet(req: Request, res: Response) {
    // get id from params
    const id = Number(req.params.id)
    
    // check if number is integer
    if (!Number.isInteger(id)) {
        res.status(400).json({ error: "Invalid trip id"})
        return
    }

    const trip = await prisma.trip.findUnique({
        where: { id },
        include: {
            activities: {
                orderBy: {startTime: { sort: "asc", nulls: "last"} },
            },
        },
    });

    if (!trip) {
        res.status(404).json({ error: "Trip not found"});
        return
    }
    
    res.status(200).json(trip)
}

export async function activityStartTimePatch(req: Request, res: Response) {
    // get ids from request parameters
    const tripId = Number(req.params.id)
    const activityId = Number(req.params.activityId)


    // early return if the tripId or activity is not an integer 
    if (!Number.isInteger(tripId) || !Number.isInteger(activityId)) {
        res.status(400).json({ error: "Invalid ID: ID is not an integer"})
        return
    }

    // should be and ISO string or Null (null = in the activity bank / not assigned time)
    const { startTime } = req.body
    
    // query to db 
    const result = await prisma.activity.updateMany({
        where: { id: activityId, tripId},
        data: { startTime: startTime ? new Date(startTime) : null},
    })

    // if there is no return then set res status to 404 and error to be activity not found
    if (result.count === 0) {
        res.status(404).json({ error: "Activity not found"})
        return
    }

    res.status(204).end();
}

export async function deleteActivitiesPatch(req: Request, res: Response) {
    const tripId = Number(req.params.id)

    if (!Number.isInteger(tripId)) {
        res.status(400).json({ error: "Invalid id"})
        return
    }

    const result = await prisma.activity.deleteMany({
        where: { tripId: tripId}
    })

    res.status(204).end()
}

export async function deleteActivityDelete(req: Request, res: Response) {
    const tripId = Number(req.params.id)
    const activityId = Number(req.params.activityId)

    if (!Number.isInteger(tripId)) {
        res.status(400).json({ error: "Invalid trip id"})
        return
    }

    if (!Number.isInteger(activityId)) {
        res.status(400).json({ error: "Invalid activity id"})
        return
    }

    try {
        await prisma.activity.delete({
            where: {
                id: activityId,
                tripId: tripId,
            }
        })
        res.status(204).end()
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            res.status(404).json({ error: "Activity not found"})
            return
        }
        throw error;
    }
}

export async function activityEditPatch(req: Request, res: Response) {
    const tripId = Number(req.params.id)
    const activityId = Number(req.params.activityId)

    const { name, category, location, duration, cost, description } = req.body;
    const durationMinutes = Math.round(Number(duration) * 60)
    const startTime = req.body.startTime ? new Date(req.body.startTime) : null
    const result = await prisma.activity.update({
        where: {
            id: activityId,
            tripId: tripId,
        },
        data: {
            name: name,
            category: category,
            location: location,
            durationMinutes: durationMinutes,
            startTime: startTime,
            cost: cost,
            description: description
        }
    })  

    res.status(200).end()

}