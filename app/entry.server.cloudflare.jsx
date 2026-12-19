import { ServerRouter } from 'react-router';
import { isbot } from 'isbot';
import { renderToReadableStream } from 'react-dom/server';

/**
 * Cloudflare Pages / Workers entry (ReadableStream).
 * Selected at build time when CF_PAGES=1 (set automatically on Pages).
 */
export default async function handleRequest(
  request,
  responseStatusCode,
  responseHeaders,
  routerContext,
  // loadContext unused but part of React Router signature
  // eslint-disable-next-line no-unused-vars
  loadContext
) {
  const nonce = routerContext.staticHandlerContext.loaderData.root?.nonce;
  const body = await renderToReadableStream(
    <ServerRouter context={routerContext} url={request.url} nonce={nonce} />,
    {
      signal: request.signal,
      nonce,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    }
  );

  if (isbot(request.headers.get('user-agent') || '')) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
