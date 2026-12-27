import { z } from 'zod';

export const placedWorkoutSchema = z.object({
	id: z.string(),
	workoutId: z.string(),
	day: z.number().int().min(1)
});

export type PlacedWorkout = z.infer<typeof placedWorkoutSchema>;