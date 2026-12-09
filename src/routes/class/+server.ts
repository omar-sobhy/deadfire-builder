import { DeadfireDbInstance } from '#lib/server/db-instance.js';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  const db = await DeadfireDbInstance();

  const classes = await db.classes.getAll();

  return Response.json(classes.map((c) => c.data));
};
