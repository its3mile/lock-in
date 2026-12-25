import { db } from '#lib/server/db/index.ts';
import { exercise } from '#lib/server/db/schema.ts';


async function getExercises() {
    const exercises = await db.select().from(exercise);
    console.log('here are the exercises: ', exercises);
    return exercises;
}


export const load = async () => {
    console.log('loading exercises...');
    return { exercises: await getExercises() };
}
