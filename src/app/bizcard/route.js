import { timingSafeEqual } from "node:crypto";
import QRCode from "qrcode";

// Hidden on purpose: not linked, not in the sitemap. Phone comes from env because the repo is public.
export const dynamic = "force-dynamic";

const SITE = "https://www.getjoe.dev";

/** @param {string} a @param {string} b */
function same(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** @param {string} s */
const esc = (s) => s.replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** @param {Request} request */
export async function GET(request) {
  const { BIZCARD_USER, BIZCARD_PASS, BIZCARD_PHONE = "" } = process.env;
  const header = request.headers.get("authorization") ?? "";
  const [user, pass] = header.startsWith("Basic ")
    ? Buffer.from(header.slice(6), "base64").toString().split(/:(.*)/s)
    : [];
  if (
    !BIZCARD_USER ||
    !BIZCARD_PASS ||
    !same(user ?? "", BIZCARD_USER) ||
    !same(pass ?? "", BIZCARD_PASS)
  ) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="bizcard"' },
    });
  }

  const qr = await QRCode.toString(SITE, { type: "svg", margin: 0 });
  const lines = [
    BIZCARD_PHONE,
    "joe@palala.me",
    "Mandaluyong, Philippines",
    "getjoe.dev",
  ].filter(Boolean);

  // 3.5 x 2 in at 300 dpi.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="600" viewBox="0 0 1050 600">
<rect width="1050" height="600" fill="#fff"/>
<g font-family="Helvetica, Arial, sans-serif" fill="#111">
<text x="70" y="150" font-size="64" font-weight="700">Joe Palala</text>
<text x="70" y="210" font-size="32" fill="#555">Senior Full-Stack Engineer</text>
${lines.map((l, i) => `<text x="70" y="${330 + i * 56}" font-size="32">${esc(l)}</text>`).join("\n")}
</g>
<svg x="680" y="170" width="300" height="300">${qr.replace(/<\?xml[^>]*>/, "")}</svg>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": 'attachment; filename="joe-palala-bizcard.svg"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
