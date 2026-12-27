import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { exercise, exerciseMuscleGroup, muscleGroup } from '#lib/server/db/schema.ts';
import type { PageServerLoad } from './$types';

export const load = (async () => {
	const exercises = await db.select().from(exercise).orderBy(exercise.name);

	const muscles = await db
		.select({
			exerciseId: exerciseMuscleGroup.exerciseId,
			name: muscleGroup.name,
			role: exerciseMuscleGroup.role
		})
		.from(exerciseMuscleGroup)
		.innerJoin(muscleGroup, eq(muscleGroup.id, exerciseMuscleGroup.muscleGroupId));

	return {
		exercises: exercises.map((e) => ({
			...e,
			muscles: muscles.filter((m) => m.exerciseId === e.id)
		}))
	};
}) satisfies PageServerLoad;
