import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';

// Required at runtime, but not during `npm run build` (the Docker build stage has no env)
function required(name: string) {
  return (value: string | undefined) => {
    if (value === undefined && !building) {
      throw new Error(`${name} must be set`);
    }
    return value ?? '';
  };
}

export const variables = defineEnvVars({
  COUCHDB_URL: {
    description: 'CouchDB host (and port), without protocol or credentials',
    schema: required('COUCHDB_URL'),
  },
  COUCHDB_USER: { description: 'CouchDB username', schema: required('COUCHDB_USER') },
  COUCHDB_PASSWORD: { description: 'CouchDB password', schema: required('COUCHDB_PASSWORD') },
});
