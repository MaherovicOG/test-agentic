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

export async function POST(request: Request) {
  const headers = request.headers;
  const authorization = headers.get("authorization");

  console.info("Incoming request headers:", {
    names: Array.from(headers.keys()),
    authorization: authorization ? "Bearer [REDACTED]" : null
  });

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
      authorization: {
        scheme: "Bearer",
        key: "[REDACTED]"
      }
    },
    { status: 200 }
  );
}
