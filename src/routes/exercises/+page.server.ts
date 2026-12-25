import { db } from '#lib/server/db/index.ts';
import { eq } from 'drizzle-orm';
import { exercise, muscleGroup, exerciseMuscleGroup } from '#lib/server/db/schema.ts';


export const load = async () => {
    const exercises = await db
        .select({
            exercise: exercise.name,
            muscle: muscleGroup.name,
            role: exerciseMuscleGroup.role
        })
        .from(exerciseMuscleGroup)
        .innerJoin(exercise, eq(exercise.id, exerciseMuscleGroup.exerciseId))
        .innerJoin(muscleGroup, eq(muscleGroup.id, exerciseMuscleGroup.muscleGroupId));
    return { exercises };
}
