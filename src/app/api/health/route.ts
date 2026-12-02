/** Liveness endpoint for Docker/Compose health checks and uptime monitors. */
export function GET() {
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
