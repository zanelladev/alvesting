import { afterEach, expect, it, vi } from 'vitest';

// O `og:image` (src/app/opengraph-image.png) sai com o endereço absoluto do site: o Next o monta sobre o `metadataBase`, que vem do
// PUBLIC_URL (o Bicep o põe no ca-web). Sem o `metadataBase`, o Next de fora da Vercel cai no localhost, e a prévia dos links quebra.
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it('monta o endereço da imagem da prévia sobre o PUBLIC_URL', async () => {
  vi.stubEnv('PUBLIC_URL', 'https://alvesting.example.test');
  const { metadata } = await import('./layout');
  expect(String(metadata.metadataBase)).toBe('https://alvesting.example.test/');
});

it('sem o PUBLIC_URL, deixa o metadataBase vazio (o Next usa o localhost)', async () => {
  vi.stubEnv('PUBLIC_URL', '');
  const { metadata } = await import('./layout');
  expect(metadata.metadataBase).toBeUndefined();
});
