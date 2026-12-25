import { sqliteTable, text, primaryKey} from 'drizzle-orm/sqlite-core';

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
