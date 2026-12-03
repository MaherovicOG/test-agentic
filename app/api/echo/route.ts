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
  const authorization = request.headers.get("authorization");
  const demoHeaders = {
    "x-demo-id": request.headers.get("x-demo-id"),
    "x-demo-value": request.headers.get("x-demo-value")
  };

  const match = authorization?.match(/^Bearer\s+(\S+)$/i);
  if (!match) {
    return NextResponse.json(
      { success: false, error: "Missing or invalid Bearer authorization header" },
      { status: 401 }
    );
  }

  console.info("Incoming demo headers:", demoHeaders);

  const body = parseBody(await request.text());

  return NextResponse.json(
    {
      success: true,
      body,
      headers: demoHeaders
    },
    { status: 200 }
  );
}
