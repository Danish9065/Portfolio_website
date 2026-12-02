import { createSupabaseAdminClient, type ApiRequest } from "./_utils.js";

type ApiResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { data, error } = await createSupabaseAdminClient()
      .from("site_settings")
      .select("value")
      .eq("key", "home")
      .abortSignal(AbortSignal.timeout(4000))
      .maybeSingle();

    if (!error && data?.value) return res.status(200).json({ ok: true });
  } catch {
    // Missing configuration and database timeouts both indicate that the site is not ready.
  }

  return res.status(503).json({ ok: false, error: "Portfolio content is unavailable." });
}
