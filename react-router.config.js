import { vercelPreset } from '@vercel/react-router/vite';

// Cloudflare Pages builds use the Pages Function instead of the Vercel preset.
const isCloudflarePages =
  process.env.CF_PAGES === '1' || process.env.PAGES === '1';

export default {
  ssr: true,
  ...(isCloudflarePages ? {} : { presets: [vercelPreset()] }),
};
