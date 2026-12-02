import { createSupabaseAdminClient, type ApiRequest } from "./_utils.js";

type ApiResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  send: (body: string) => void;
  json: (payload: unknown) => void;
};

const publicPaths = ["/", "/about", "/projects", "/experience", "/services", "/resume", "/testimonials", "/contact"];

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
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
  } catch {
    res.setHeader("Cache-Control", "no-store");
    return res.status(503).json({ error: "The sitemap is temporarily unavailable." });
  }
}
