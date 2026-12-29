import { db } from '#lib/server/db/index.ts'
import { exercise, muscleGroup, exerciseMuscleGroup, activity, exerciseCategory} from './schema.ts';
import exerciseCategoryDataFile from './data/exercise-categories.json';
import exerciseDataFile from './data/exercises.json';
import muscleGroupDataFile from './data/muscle-groups.json';
import activityDataFile from './data/activities.json';

async function seed() {

    await db.insert(exerciseCategory).values(exerciseCategoryDataFile.map((item) => ({
        "id": item.id,
		"name": item.name,
		"tracksWeight": item.tracksWeight,
		"tracksReps": item.tracksReps,
		"tracksDuration": item.tracksDuration,
		"tracksDistance": item.tracksDistance,
		"defaultSets": item.defaultSets,
		"defaultReps": item.defaultReps,
		"defaultDurationSeconds": item.defaultDurationSeconds,
		"defaultDistanceMetres": item.defaultDistanceMetres
    }))).onConflictDoNothing();

    const exerciseRows = exerciseDataFile.map(item => ({
        id: item.id,
        name: item.name,
        description: item.instructions.join('\n'),
        equipment: item.equipment,
        categoryId: item.category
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
