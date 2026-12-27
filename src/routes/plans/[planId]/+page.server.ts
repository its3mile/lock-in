import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '#lib/server/db/index.ts';
import { plan, trainingSession, workout } from '#lib/server/db/schema.ts';
import { placedWorkoutSchema, type PlacedWorkout } from './schema.ts';
import type { Actions, PageServerLoad } from './$types';

export const load = (async ({ params }) => {
	const [currentPlan] = await db.select().from(plan).where(eq(plan.id, params.planId)).limit(1);
	if (!currentPlan) {
		error(404, 'Plan not found');
	}

	const workouts = await db.select().from(workout);

	const placedWorkouts = await db
		.select({
			id: trainingSession.id,
			workoutId: trainingSession.workoutId,
			day: trainingSession.day
		})
		.from(trainingSession)
		.where(eq(trainingSession.planId, currentPlan.id));

	return { plan: currentPlan, workouts, placedWorkouts };
}) satisfies PageServerLoad;

// Replace everything saved for this plan. In a transaction, either all of it happens or none of it.
function replaceSessions(planId: string, placedWorkouts: PlacedWorkout[]) {
	db.transaction((tx) => {
		tx.delete(trainingSession).where(eq(trainingSession.planId, planId)).run();

		if (placedWorkouts.length > 0) {
			const rows = placedWorkouts.map((placed) => ({ ...placed, planId }));
			tx.insert(trainingSession).values(rows).run();
		}
	});
}

export const actions = {
	save: async ({ request, params }) => {
		const data = await request.formData();

		const json = data.get('workoutPlaced');
		if (typeof json !== 'string') {
			return fail(400, { message: 'No workouts were sent' });
		}

		const result = z.array(placedWorkoutSchema).safeParse(JSON.parse(json));
		if (!result.success) {
			return fail(400, { message: 'The plan could not be read' });
		}

		replaceSessions(params.planId, result.data);

		return { success: true, message: 'Plan saved' };
	}
} satisfies Actions;