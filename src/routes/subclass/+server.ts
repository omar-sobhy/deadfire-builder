import { DeadfireDbInstance } from '#lib/server/db-instance.js';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  const db = await DeadfireDbInstance();

  const subclasses = await db.subclasses.getAll();

  return Response.json(subclasses.map((s) => s.data));
};
