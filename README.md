# Bearer Echo API

A minimal Next.js application with one API endpoint: `POST /api/echo`.

The endpoint accepts any text request body. If the body contains valid JSON, the
response includes it as JSON; otherwise, the body is returned as a string. A
valid `Authorization: Bearer <key>` header is required.

The response echoes the body and includes request headers. The Bearer key and
other credential-like header values are redacted in both the response and
server logs to prevent credentials from being exposed.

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
  -H 'Authorization: Bearer my-secret-key' \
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
    "authorization": "Bearer [REDACTED]",
    "content-type": "application/json"
  },
  "authorization": {
    "scheme": "Bearer",
    "key": "[REDACTED]"
  }
}
```

Requests with a missing or malformed Bearer header receive `401 Unauthorized`.

## Production

```bash
npm run build
npm start
```
