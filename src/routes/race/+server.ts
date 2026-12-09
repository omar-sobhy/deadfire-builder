import { DeadfireDbInstance } from '#lib/server/db-instance.js';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  const db = await DeadfireDbInstance();

  const races = await db.races.getAll();

  return Response.json(races.map((r) => r.data));
};
