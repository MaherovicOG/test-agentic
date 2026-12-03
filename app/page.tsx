export default function Home() {
  return (
    <main>
      <h1>Bearer Echo API</h1>
      <p>Send a POST request to <code>/api/echo</code> with a Bearer authorization header.</p>
      <p>The response echoes the request body. Authorization credentials are never returned or logged.</p>
    </main>
  );
}
