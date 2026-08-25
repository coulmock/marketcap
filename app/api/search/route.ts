import { getSymbolSearch } from "@/lib/market";

/**
 * GET /api/search?q=appl
 *
 * Returns up to 8 symbol matches as `{ results: SymbolMatch[] }` for the search
 * autocomplete. Server-only: the Finnhub key stays on the server. An empty or
 * missing query returns an empty result set rather than an error.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();

  if (!q) {
    return Response.json({ results: [] });
  }

  if (!process.env.FINNHUB_API_KEY) {
    return Response.json(
      { error: "FINNHUB_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  try {
    const results = await getSymbolSearch(q);
    return Response.json({ results });
  } catch (err) {
    return Response.json(
      { error: (err as Error).message ?? "Search failed." },
      { status: 502 },
    );
  }
}
