import { fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { exercise, workout, workoutExercise, activity } from '#lib/server/db/schema.ts';
import { workoutSchema } from './schema.ts'
import type { Actions, PageServerLoad } from './$types';

export const load = (async () => {
	const exercises = await db
		.select({ id: exercise.id, name: exercise.name })
		.from(exercise)
		.orderBy(exercise.name);

	const workouts = await db.select().from(workout).orderBy(workout.name);
	
	const workoutExercises = await db
		.select({ workoutId: workoutExercise.workoutId, id: exercise.id, name: exercise.name })
		.from(workoutExercise)
		.innerJoin(exercise, eq(exercise.id, workoutExercise.exerciseId));

	const activities = await db.select().from(activity).orderBy(activity.name);

	return {
		exercises,
		workouts: workouts.map((w) => ({
			...w,
			exercises: workoutExercises.filter((e) => e.workoutId === w.id)
		})),
		activities
	};
}) satisfies PageServerLoad;

export const actions = {
	create: async ({ request }) => {
		const data = await request.formData();

		const result = workoutSchema.safeParse({
			name: data.get('name'),
			activityId: data.get('activityId'),
			exerciseIds: data.getAll('exerciseId')
		});
		if (!result.success) {
			return fail(400, { message: result.error.issues[0].message });
		}
		const { name, activityId, exerciseIds } = result.data;

		const workoutName = name.trim();
		const workoutId = workoutName.toLowerCase().replaceAll(' ', '-');

		const created = await db
			.insert(workout)
			.values({ id: workoutId, name: workoutName, activityId: activityId })
			.onConflictDoNothing()
			.returning();
		if (created.length === 0) {
			return fail(409, { message: 'A workout with this name already exists' });
		}

		await db
			.insert(workoutExercise)
			.values(exerciseIds.map((exerciseId) => ({ workoutId, exerciseId })));

		return { success: true, workoutName };
	}
} satisfies Actions;
