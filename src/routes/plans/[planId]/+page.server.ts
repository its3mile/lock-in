import { db } from '#lib/server/db/index.ts';
import { plan, workout } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';
import { error} from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load = (async ({params}) => {
    const [currentPlan] = await db.select().from(plan).where(eq(plan.id, params.planId)).limit(1);
    
    if (!currentPlan) {
        error(404, 'Plan not found');
    }

    const workouts = await db.select().from(workout);

    return { success: true, plan: currentPlan, workouts};
}) satisfies PageServerLoad;


export const actions = {} satisfies Actions;
