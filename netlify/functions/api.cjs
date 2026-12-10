let handlerPromise;

exports.handler = async (event, context) => {
  if (!handlerPromise) {
    handlerPromise = import('../../backend/dist/serverless.js')
      .then(module => module.handler)
      .catch(error => {
        handlerPromise = undefined;
        throw error;
      });
  }

  const handler = await handlerPromise;
  const prefix = '/.netlify/functions/api';

  const path = event.path.startsWith(prefix)
    ? event.path.slice(prefix.length)
    : event.path;

  const normalizedPath =
    path === '/api' || path.startsWith('/api/')
      ? path
      : `/api${path.startsWith('/') ? path : `/${path}`}`;

  return handler(
    { ...event, path: normalizedPath },
    context
  );
};