import { integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export * from './auth.schema';

// ---------- Predefined data (loaded by the seed, with fixed ids) ----------

export const exerciseCategory = sqliteTable('exercise_category', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),

	// What can be recorded, and the starting values for a new exercise in a workout
	//
	// | Category                                      | Weight | Reps | Duration | Distance |
	// |-----------------------------------------------|--------|------|----------|----------|
	// | strength, powerlifting, olympic weightlifting | x      | x    |          |          |
	// | plyometrics                                   |        | x    |          |          |
	// | stretching                                    |        |      | x        |          |
	// | cardio                                        |        |      | x        | x        |
	// | strongman                                     | x      | x    |          | x        |
	tracksWeight: integer('tracks_weight', { mode: 'boolean' }).notNull(),
	tracksReps: integer('tracks_reps', { mode: 'boolean' }).notNull(),
	tracksDuration: integer('tracks_duration', { mode: 'boolean' }).notNull(),
	tracksDistance: integer('tracks_distance', { mode: 'boolean' }).notNull(),
	defaultSets: integer('default_sets').notNull(), // all exercises have at least 1 set
	defaultReps: integer('default_reps'),
	defaultDurationSeconds: integer('default_duration_seconds'),
	defaultDistanceMetres: integer('default_distance_metres')
});

export const exercise = sqliteTable('exercise', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
	description: text('description').notNull(),
	equipment: text('equipment').notNull(),
	categoryId: text('category_id')
		.notNull()
		.references(() => exerciseCategory.id)
});

export const muscleGroup = sqliteTable('muscle_group', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
	category: text('category').notNull() // arms, legs, back...
});

export const exerciseMuscleGroup = sqliteTable(
	'exercise_muscle_group',
	{
		exerciseId: text('exercise_id')
			.notNull()
			.references(() => exercise.id),
		muscleGroupId: text('muscle_group_id')
			.notNull()
			.references(() => muscleGroup.id),
		role: text('role').notNull() // primary or secondary
	},
	(table) => [primaryKey({ columns: [table.exerciseId, table.muscleGroupId] })]
);

export const activity = sqliteTable('activity', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull()
});

// ---------- Created by the user (with generated ids) ----------

export const workout = sqliteTable('workout', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text('name').unique().notNull(),
	activityId: text('activity_id')
		.notNull()
		.references(() => activity.id)
});

// One line of a workout. The same exercise can appear more than once.
export const workoutExercise = sqliteTable('workout_exercise', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	workoutId: text('workout_id')
		.notNull()
		.references(() => workout.id, { onDelete: 'cascade' }),
	exerciseId: text('exercise_id')
		.notNull()
		.references(() => exercise.id),
	position: integer('position').notNull(),
	targetSets: integer('target_sets').notNull(),
	targetReps: integer('target_reps'),
	targetWeightKg: real('target_weight_kg'),
	targetDurationSeconds: integer('target_duration_seconds'),
	targetDistanceMetres: integer('target_distance_metres'),
	targetRestSeconds: integer('target_rest_seconds')
});

export const plan = sqliteTable('plan', {
	id: text('id')
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text('name').unique().notNull(),
	createdAt: text('created_at')
		.notNull()
		.$defaultFn(() => new Date().toLocaleDateString('en-CA')), // YYYY-MM-DD
	period: integer('period').notNull() // days
});

// A workout placed on a day of a plan
export const trainingSession = sqliteTable('training_session', {
	id: text('id').primaryKey(), // created by the plan board
	planId: text('plan_id')
		.notNull()
		.references(() => plan.id),
	workoutId: text('workout_id')
		.notNull()
		.references(() => workout.id),
	day: integer('day').notNull()
});