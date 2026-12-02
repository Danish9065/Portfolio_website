import { createSupabaseAdminClient, getQueryValue, type ApiRequest } from "./_utils.js";

type ApiResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  send: (body: string) => void;
  json: (payload: unknown) => void;
};

const publicPaths = ["/", "/about", "/projects", "/experience", "/services", "/resume", "/testimonials", "/contact"];
export const portfolioEndpoints = ["home", "health", "ready", "sitemap"];

async function loadHomeContent() {
  const { data, error } = await createSupabaseAdminClient()
    .from("site_settings")
    .select("value")
    .eq("key", "home")
    .abortSignal(AbortSignal.timeout(4000))
    .maybeSingle();

  if (error) throw error;
  return data?.value ?? null;
}

async function serveSitemap(res: ApiResponse) {
  const { data, error } = await createSupabaseAdminClient()
    .from("projects")
    .select("slug")
    .order("slug")
    .abortSignal(AbortSignal.timeout(4000));
  if (error) throw error;

  const paths = [...publicPaths, ...data.map(({ slug }) => `/projects/${encodeURIComponent(slug)}`)];
  const origin = new URL(process.env.VITE_SITE_URL || "https://danish-portfolio9065.vercel.app").origin;
  const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const endpoint = getQueryValue(req, "endpoint");
  res.setHeader("Cache-Control", "no-store");
  if (!endpoint || !portfolioEndpoints.includes(endpoint)) {
    return res.status(404).json({ error: "Endpoint not found." });
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (endpoint === "health") return res.status(200).json({ ok: true });

  if (endpoint === "sitemap") {
    try {
      return await serveSitemap(res);
    } catch {
      return res.status(503).json({ error: "The sitemap is temporarily unavailable." });
    }
  }

  if (endpoint === "ready") {
    try {
      if (await loadHomeContent()) return res.status(200).json({ ok: true });
    } catch {
      // Missing configuration and database timeouts both indicate that the site is not ready.
    }
    return res.status(503).json({ ok: false, error: "Portfolio content is unavailable." });
  }

  try {
    const content = await loadHomeContent();
    if (!content) return res.status(404).json({ error: "Home content is not configured." });
    return res.status(200).json(content);
  } catch (error) {
    console.error("Home API error:", error);
    return res.status(500).json({ error: "Home content could not be loaded." });
  }
}
