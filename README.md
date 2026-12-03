# Bearer Echo API

A minimal Next.js application with one API endpoint: `POST /api/echo`.

The endpoint accepts any text request body. If the body contains valid JSON, the
response includes it as JSON; otherwise, the body is returned as a string. A
valid `Authorization: Bearer <key>` header is required.

The response echoes the body and the two explicitly selected demo headers.
The `Authorization` header is required but never returned or logged. Other
headers, including headers added by hosting proxies, are not echoed.

## Run locally

```bash
npm install
npm run dev
```

The endpoint is available at `http://localhost:3000/api/echo`.

## Example

```bash
curl -i http://localhost:3000/api/echo \
  -X POST \
  -H 'Authorization: Bearer demo-key-123' \
  -H 'X-Demo-Id: req-7f3a9c2e' \
  -H 'X-Demo-Value: sample-6d82b14a' \
  -H 'Content-Type: application/json' \
  -d '{"message":"hello"}'
```

Successful response (`200 OK`):

```json
{
  "success": true,
  "body": {
    "message": "hello"
  },
  "headers": {
    "x-demo-id": "req-7f3a9c2e",
    "x-demo-value": "sample-6d82b14a"
  }
}
```

Requests with a missing or malformed Bearer header receive `401 Unauthorized`.

## Production

```bash
npm run build
npm start
```
