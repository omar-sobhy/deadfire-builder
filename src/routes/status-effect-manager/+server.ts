import { DeadfireDbInstance } from '#lib/server/db-instance.js';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  const db = await DeadfireDbInstance();

  const entries = await db.statusEffectManager.getAll();

  return Response.json(entries.map((e) => e.data));
};
