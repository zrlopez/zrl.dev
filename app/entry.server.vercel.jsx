import { handleRequest as vercelHandleRequest } from '@vercel/react-router/entry.server';

export default function handleRequest(
  request,
  responseStatusCode,
  responseHeaders,
  routerContext,
  loadContext
) {
  return vercelHandleRequest(
    request,
    responseStatusCode,
    responseHeaders,
    routerContext,
    loadContext,
    { nonce: routerContext.staticHandlerContext.loaderData.root?.nonce }
  );
}
