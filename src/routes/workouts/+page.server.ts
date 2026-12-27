import { fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { exercise, workout, workoutExercise } from '#lib/server/db/schema.ts';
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

	return {
		exercises,
		workouts: workouts.map((w) => ({
			...w,
			exercises: workoutExercises.filter((e) => e.workoutId === w.id)
		}))
	};
}) satisfies PageServerLoad;

export const actions = {
	create: async ({ request }) => {
		const data = await request.formData();

		const name = data.get('name');
		if (typeof name !== 'string' || !name.trim()) {
			return fail(400, { message: 'Workout name is required' });
		}

		const exerciseIds = data.getAll('exerciseId').map(String);
		if (exerciseIds.length === 0) {
			return fail(400, { message: 'Choose at least one exercise' });
		}

		const workoutName = name.trim();
		const workoutId = workoutName.toLowerCase().replaceAll(' ', '-');

		const created = await db
			.insert(workout)
			.values({ id: workoutId, name: workoutName })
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
