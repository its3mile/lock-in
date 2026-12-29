import { fail } from '@sveltejs/kit';
import { eq, inArray } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import {
	exercise,
	workout,
	workoutExercise,
	activity,
	exerciseCategory
} from '#lib/server/db/schema.ts';
import { workoutSchema } from './schema.ts';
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

		// The chosen exercises, with the defaults from their category
		const exercises = await db
			.select({
				id: exercise.id,
				defaultSets: exerciseCategory.defaultSets,
				defaultReps: exerciseCategory.defaultReps,
				defaultDurationSeconds: exerciseCategory.defaultDurationSeconds,
				defaultDistanceMetres: exerciseCategory.defaultDistanceMetres
			})
			.from(exercise)
			.innerJoin(exerciseCategory, eq(exerciseCategory.id, exercise.categoryId))
			.where(inArray(exercise.id, exerciseIds));

		// Create the workout and its exercises together, or not at all
		const created = db.transaction((tx) => {
			const [newWorkout] = tx
				.insert(workout)
				.values({ name, activityId })
				.onConflictDoNothing()
				.returning()
				.all();
			
			if (!newWorkout) {
				return false
			};

			tx.insert(workoutExercise)
				.values(
					exercises.map((item, index) => ({
						workoutId: newWorkout.id,
						exerciseId: item.id,
						position: index,
						targetSets: item.defaultSets,
						targetReps: item.defaultReps,
						targetWeightKg: 0,
						targetDurationSeconds: item.defaultDurationSeconds,
						targetDistanceMetres: item.defaultDistanceMetres,
						targetRestSeconds: 30
					}))
				)
				.run();
			return true;
		});
		if (!created) {
			return fail(409, { message: 'A workout with this name already exists' });
		}

		return { success: true, workoutName: name };
	}
} satisfies Actions;
