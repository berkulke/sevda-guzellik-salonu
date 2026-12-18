import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SeoCollectedData, SeoSsrContext } from './components/SeoHead';

export function render(url: string): { html: string; seo: SeoCollectedData | null } {
  let seo: SeoCollectedData | null = null;
  const html = renderToString(
    <SeoSsrContext.Provider
      value={{
        onCollect: (data) => {
          seo = data;
        },
      }}
    >
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </SeoSsrContext.Provider>
  );
  return { html, seo };
}
