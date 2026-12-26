import { db } from '#lib/server/db/index.ts';
import { eq } from 'drizzle-orm';
import { activity } from '#lib/server/db/schema.ts';

export const load = async () => {
    const activities = await db.select().from(activity);
    return { activities };
}
