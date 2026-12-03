import {
  createCsrfToken,
  getCsrfSecret,
  isAllowedOrigin,
  SECURITY_API_HEADERS,
  type PagesContext,
} from "../lib/security";

export async function onRequestGet({ env, request }: PagesContext): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return new Response(JSON.stringify({ error: "Forbidden origin." }), {
      status: 403,
      headers: { "Content-Type": "application/json", ...SECURITY_API_HEADERS },
    });
  }

  const secret = getCsrfSecret(env, request);
  if (!secret) {
    return new Response(
      JSON.stringify({ error: "Server security configuration error." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...SECURITY_API_HEADERS },
      }
    );
  }
  const token = await createCsrfToken(secret);
  const isHttps = new URL(request.url).protocol === "https:";

  const cookieParts = [
    `oits_csrf_token=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    "Max-Age=3600",
  ];
  if (isHttps) cookieParts.push("Secure");

  return new Response(JSON.stringify({ csrfToken: token }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": cookieParts.join("; "),
      ...SECURITY_API_HEADERS,
    },
  });
}
