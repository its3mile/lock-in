import { db } from '#lib/server/db/index.ts'
import { exercise, muscleGroup, exerciseMuscleGroup } from './schema.ts';
import exercises from './data/exercises.json';

async function seed() {
    console.log(exercises[0])
    const rows = exercises.map(item => ({
            id: item.id,
            name: item.name,
            description: item.instructions.join('\n'),
            equipment: item.equipment
    }));
    await db.insert(exercise).values(rows).onConflictDoNothing();
}

export { seed };
