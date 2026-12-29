import { error, fail } from '@sveltejs/kit';
import { eq, inArray } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { exercise, exerciseCategory, workout, workoutExercise } from '#lib/server/db/schema.ts';
import { exerciseIdsSchema } from './schema.ts';
import type { Actions, PageServerLoad } from './$types';

// Every exercise, for the checkboxes
function getAllExercises() {
	return db.select({ id: exercise.id, name: exercise.name }).from(exercise).orderBy(exercise.name);
}

// Only the exercises in this workout
function getWorkoutExercises(workoutId: string) {
	return db
		.select({ id: exercise.id, name: exercise.name, description: exercise.description })
		.from(workoutExercise)
		.innerJoin(exercise, eq(exercise.id, workoutExercise.exerciseId))
		.where(eq(workoutExercise.workoutId, workoutId))
		.orderBy(exercise.name);
}

function replaceExercises(workoutId: string, exerciseIds: string[]) {
	db.transaction((tx) => {
		tx.delete(workoutExercise).where(eq(workoutExercise.workoutId, workoutId)).run();

		if (exerciseIds.length > 0) {
			const exercises = db
				.select({
					id: exercise.id,
					defaultSets: exerciseCategory.defaultSets,
					defaultReps: exerciseCategory.defaultReps,
					defaultDurationSeconds: exerciseCategory.defaultDurationSeconds,
					defaultDistanceMetres: exerciseCategory.defaultDistanceMetres
				})
				.from(exercise)
				.innerJoin(exerciseCategory, eq(exercise.categoryId, exerciseCategory.id))
				.where(inArray(exercise.id, exerciseIds))
				.all();

			tx.insert(workoutExercise)
				.values(
					exercises.map((item, index) => ({
						workoutId: workoutId,
						exerciseId: item.id,
						position: index,
						targetSets: item.defaultSets,
						targetReps: item.defaultSets,
						targetWeightKg: 0,
						targetDurationSeconds: item.defaultDurationSeconds,
						targetDistanceMetres: item.defaultDistanceMetres,
						targetRestSeconds: 30
					}))
				)
				.run();
		}
	});
}

export const load = (async ({ params }) => {
	const [currentWorkout] = await db.select().from(workout).where(eq(workout.id, params.workoutId));
	if (!currentWorkout) {
		error(404, 'Workout not found');
	}

	return {
		workout: currentWorkout,
		workoutExercises: await getWorkoutExercises(currentWorkout.id),
		allExercises: await getAllExercises()
	};
}) satisfies PageServerLoad;

export const actions = {
	replaceExercises: async ({ request, params }) => {
		const data = await request.formData();

		const result = exerciseIdsSchema.safeParse(data.getAll('exerciseId'));
		if (!result.success) {
			return fail(400, { message: result.error.issues[0].message });
		}

		replaceExercises(params.workoutId, result.data);

		return { success: true, message: 'Workout updated' };
	}
} satisfies Actions;
