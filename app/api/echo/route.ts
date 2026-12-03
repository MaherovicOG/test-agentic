import { NextResponse } from "next/server";

function parseBody(body: string): unknown {
  if (body.length === 0) {
    return "";
  }

  try {
    return JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return body;
    }
    throw error;
  }
}

function sanitizeHeaders(headers: Headers): Record<string, string> {
  return Object.fromEntries(
    Array.from(headers.entries(), ([name, value]) => {
      if (!/(auth|cookie|token|secret|key|password|credential|session)/i.test(name)) {
        return [name, value];
      }

      const scheme = name.toLowerCase() === "authorization"
        ? value.match(/^(\S+)\s+/)?.[1]
        : undefined;
      return [name, scheme ? `${scheme} [REDACTED]` : "[REDACTED]"];
    })
  );
}

export async function POST(request: Request) {
  const headers = request.headers;
  const authorization = headers.get("authorization");
  const requestHeaders = sanitizeHeaders(headers);

  console.info("Incoming request headers:", requestHeaders);

  const match = authorization?.match(/^Bearer\s+(\S+)$/i);
  if (!match) {
    return NextResponse.json(
      { success: false, error: "Missing or invalid Bearer authorization header" },
      { status: 401 }
    );
  }

  const body = parseBody(await request.text());

  return NextResponse.json(
    {
      success: true,
      body,
      headers: requestHeaders,
    },
    { status: 200 }
  );
}
