import * as z from 'zod';

export const workoutSchema = z.object({
	name: z.string().trim().min(3, 'Name must be at least 3 characters').max(32, 'Name is too long'),
	activityId: z.string('Choose an activity'),
	exerciseIds: z.array(z.string()).nonempty('Choose at least one exercise')
});

export type Workout = z.infer<typeof workoutSchema>;
