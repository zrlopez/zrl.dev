import { createRequestHandler } from 'react-router';
import * as build from '../build/server/index.js';

const handleRequest = createRequestHandler(build, process.env.NODE_ENV);

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === 'GET' || request.method === 'HEAD') {
    try {
      const response = await env.ASSETS.fetch(request.clone());
      if (response.status >= 200 && response.status < 400) {
        return response;
      }
    } catch {
      // Requests that are not static assets are handled by React Router.
    }
  }

  return handleRequest(request, {
    cloudflare: {
      ...context,
      cf: request.cf,
      ctx: {
        waitUntil: context.waitUntil.bind(context),
        passThroughOnException: context.passThroughOnException.bind(context),
      },
      caches,
    },
  });
}
