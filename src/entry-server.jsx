import { StaticRouter } from 'react-router-dom';
import { prerender } from 'react-dom/static';
import App from './App';
import { AuthProvider } from './context/AuthContext';

// Used only at build time by scripts/prerender.mjs to turn routes into static HTML.
export async function render(url) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </StaticRouter>,
  );

  const reader = prelude.getReader();
  const decoder = new TextDecoder();
  let html = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    html += decoder.decode(value, { stream: true });
  }
  return html + decoder.decode();
}
