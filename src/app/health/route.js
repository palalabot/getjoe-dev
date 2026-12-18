// Not force-static: a cached {} from the CDN would not prove the app is up.
export function GET() {
  return Response.json({});
}
