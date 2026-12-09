import type { ServerInit } from '@sveltejs/kit/hooks';
import { DeadfireDbInstance } from '#lib/server/db-instance.js';

export const init: ServerInit = async () => {
  await DeadfireDbInstance();
};
