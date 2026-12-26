import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { plan } from '#lib/server/db/schema.ts';
import { db } from '#lib/server/db/index.ts';

export const load = (async () => {
    const plans = await db.select().from(plan);
    return { plans };
}) satisfies PageServerLoad;


export const actions = {
    // Action to create a new plan
    create: async ({ request }) => {
        // Get the form data
        const data = await request.formData();

        // Get the plan name from the form
        // must be a non-empty string, of between 3 and 32 characters (inclusive)
        const planName = data.get('name');
        if (typeof planName !== 'string' || !planName.trim() || planName.trim().length < 3 || planName.trim().length > 32) {
            return fail(400, { message: 'Plan name is required and must be at least 3 and no more than 32 characters long' });
        }

        // Get the plan period
        // must be a number between 7 and 365 (inclusive)
        const planPeriod = Number(data.get('period'));
        if (!planPeriod || planPeriod < 7 || planPeriod > 365) {
            return fail(400, { message: 'Plan period is required and must be between 7 and 365 days' });
        }

        // Format the plan name by trimming leading and trailing whitespace
        const formattedPlanName = planName.trim();

        // Infer the plan id from the name
        // Simply trim, convert to lower case and replace any spaces with hyphens
        const planId = formattedPlanName.toString().toLowerCase().replaceAll(' ', '-');

        // Insert the plan into the DB
        const result = await db.insert(plan).values({
            id: planId,
            name: formattedPlanName,
            period: planPeriod
        }).onConflictDoNothing().returning();

        // Check the insert is successful
        if (result.length === 0) {
            return fail(409, { message: 'A plan of this name already exists' });
        }

        return { success: true, planName: formattedPlanName };
    }
} satisfies Actions;
