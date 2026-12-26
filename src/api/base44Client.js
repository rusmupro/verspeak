import { createClient } from '@base44/sdk';
import { appParams, base44BaseUrl } from '@/lib/app-params';

const { appId, token, functionsVersion } = appParams;

// Talk to the hosted Base44 backend even when the frontend is served from
// another origin (Timeweb Cloud, a custom domain, etc.).
export const base44 = createClient({
  appId,
  token,
  functionsVersion,
  serverUrl: base44BaseUrl,
  requiresAuth: false,
  appBaseUrl: base44BaseUrl
});
