import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import AppRoutes from './AppRoutes';
import { getRouteSEO, getPrerenderRoutes } from './data/seo';

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
  const seo = getRouteSEO(url);
  return { html, seo };
}

export { getPrerenderRoutes };
