import { sqliteTable, text, primaryKey, integer} from 'drizzle-orm/sqlite-core';

export * from './auth.schema';

export const exercise = sqliteTable('exercise', {
	id: text('id')
		.primaryKey(),
	name: text('name').unique().notNull(),
	description: text('description').notNull(),
	equipment: text('equipment').notNull(),
});

export const muscleGroup = sqliteTable('muscle_group', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
	category: text('category').notNull()
});

export const exerciseMuscleGroup = sqliteTable('exercise_muscle_group', {
	exerciseId: text('exercise_id')
		.notNull()
		.references(() => exercise.id),
	muscleGroupId: text('muscle_group_id')
		.notNull()
		.references(() => muscleGroup.id),
	role: text('role').notNull()
}, (table) => [primaryKey({ columns: [table.exerciseId, table.muscleGroupId] })]);

export const activity = sqliteTable('activity', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
});

export const activityType = sqliteTable('activity_type', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
	activityId: text('activity_id').notNull().references(() => activity.id),
});

export const plan = sqliteTable('plan', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),
	createdAt: text('created_at').notNull().$defaultFn(() => new Date().toLocaleDateString()),
	period: integer('period').notNull()
});

export const workout = sqliteTable('workout', {
	id: text('id').primaryKey(),
	name: text('name').unique().notNull(),

});

export const workoutExercise = sqliteTable('workout_exercise',{
	workoutId: text('workout_id').notNull().references(() => workout.id),
	exerciseId: text('exercise_id').notNull().references(() => exercise.id)
}, (table) => [primaryKey({ columns: [table.workoutId, table.exerciseId] })]);

export const trainingSession = sqliteTable('training_session', {
	id: text('id').primaryKey(),
	planId: text('plan_id').notNull().references(() => plan.id),
	workoutId: text('workout_id').notNull().references(() => workout.id),
	day: integer('day').notNull(),
});