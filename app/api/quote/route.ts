import { getQuotes } from "@/lib/market";

/**
 * GET /api/quote?symbols=AAPL,GOOGL,MSFT
 *
 * Returns live quotes for the requested symbols as `{ quotes: Quote[] }`.
 * Server-only: the Finnhub key stays on the server and never reaches the client.
 * Symbols that fail to resolve are simply omitted from the response.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("symbols");

  if (!raw) {
    return Response.json(
      { error: "Missing required ?symbols= query parameter." },
      { status: 400 },
    );
  }

  // De-duplicate and normalize (e.g. "aapl, googl,AAPL" -> ["AAPL", "GOOGL"]).
  const symbols = Array.from(
    new Set(
      raw
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean),
    ),
  );

  if (symbols.length === 0) {
    return Response.json(
      { error: "No valid symbols provided." },
      { status: 400 },
    );
  }

  if (!process.env.FINNHUB_API_KEY) {
    return Response.json(
      { error: "FINNHUB_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  try {
    const quotes = await getQuotes(symbols);
    return Response.json({ quotes });
  } catch (err) {
    return Response.json(
      { error: (err as Error).message ?? "Failed to fetch quotes." },
      { status: 502 },
    );
  }
}
