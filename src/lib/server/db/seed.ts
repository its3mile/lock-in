import { db } from '#lib/server/db/index.ts'
import { exercise, muscleGroup, exerciseMuscleGroup, activity, activityType} from './schema.ts';
import exerciseDataFile from './data/exercises.json';
import muscleGroupDataFile from './data/muscle-groups.json';
import activityDataFile from './data/activities.json';

async function seed() {

    const exerciseRows = exerciseDataFile.map(item => ({
        id: item.id,
        name: item.name,
        description: item.instructions.join('\n'),
        equipment: item.equipment
    }));

    await db.insert(exercise).values(exerciseRows).onConflictDoNothing();

    const muscleGroupRows = muscleGroupDataFile.map(item => ({
        id: item.id,
        name: item.name,
        category: item.category
    }))

    await db.insert(muscleGroup).values(muscleGroupRows).onConflictDoNothing();

    const exerciseMuscleGroupRows = exerciseDataFile.flatMap(exerciseItem => {
        const primaryMuscleGroupRows = exerciseItem.primaryMuscles.map(primaryMuscleItem => ({
            exerciseId: exerciseItem.id,
            muscleGroupId: primaryMuscleItem,
            role: "primary"
        })
        );
        const secondaryMuscleGroupRows = exerciseItem.secondaryMuscles.map(secondaryMuscleItem => ({
            exerciseId: exerciseItem.id,
            muscleGroupId: secondaryMuscleItem,
            role: "secondary"
        })
        );
        return [...primaryMuscleGroupRows, ...secondaryMuscleGroupRows];
    }
    );

    await db.insert(exerciseMuscleGroup).values(exerciseMuscleGroupRows).onConflictDoNothing();

    const activityRows = activityDataFile.map(item => ({
        id: item.id,
        name: item.name,
    }));

    await db.insert(activity).values(activityRows).onConflictDoNothing();

}

export { seed };
