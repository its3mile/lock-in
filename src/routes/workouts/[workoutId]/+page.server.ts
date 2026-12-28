import type { PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.js';
import { workoutExercise, exercise } from '#lib/server/db/schema.js';
import { eq } from 'drizzle-orm';

async function getExercises(
	workoutId: string
): Promise<{ id: string; name: string; description: string }[]> {
	const exercises = await db
		.select({
			id: exercise.id,
			name: exercise.name,
			description: exercise.description
		})
		.from(workoutExercise)
		.where(eq(workoutExercise.workoutId, workoutId))
		.rightJoin(exercise, eq(workoutExercise.exerciseId, exercise.id));
	return exercises;
}

export const load = (async ({ params }) => {
	const exercises = await getExercises(params.workoutId);
	return {
		exercises
	};
}) satisfies PageServerLoad;
