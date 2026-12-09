import { DeadfireDbInstance } from '#lib/server/db-instance.js';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  const db = await DeadfireDbInstance();

  const cultures = await db.cultures.getAll();

  return Response.json(cultures.map((c) => c.data));
};
